"use server";

import { v2 as cloudinary } from 'cloudinary';
import { db, users } from '@repo/db';
import { eq } from 'drizzle-orm';
import { auth } from '@/auth';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function uploadProfileImage(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: 'Unauthorized' };
  }

  const file = formData.get('image') as File;
  if (!file) {
    return { error: 'No image provided' };
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = new Uint8Array(arrayBuffer);

  try {
    const result = await new Promise<any>((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        {
          folder: 'css-forge',
          resource_type: 'image',
        },
        (error: any, result: any) => {
          if (error) {
            reject(error);
          } else {
            resolve(result);
          }
        }
      ).end(buffer);
    });

    await db.update(users).set({ image: result.secure_url }).where(eq(users.id, session.user.id));

    return { success: true, url: result.secure_url };
  } catch (error) {
    console.error('Failed to upload image:', error);
    return { error: 'Failed to upload image' };
  }
}
