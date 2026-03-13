"use server";

import { db, components, users } from "@repo/db";
import { auth, signIn, signOut } from "@/auth";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

export async function signUpAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const name = formData.get("name") as string;

  if (!email || !password || !name) {
    return { error: "Missing required fields" };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    await db.insert(users).values({
      email,
      password: hashedPassword,
      name,
    });
    return { success: true };
  } catch (error) {
    console.error("Signup error:", error);
    return { error: "User already exists or database error" };
  }
}

export async function signInAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: "/explorer",
    });
  } catch (error: any) {
    if (error.type === "CredentialsSignin") {
      return { error: "Invalid credentials" };
    }
    throw error;
  }
}

export async function signInWithGitHub() {
  await signIn("github", { redirectTo: "/explorer" });
}

export async function signInWithGoogle() {
  await signIn("google", { redirectTo: "/explorer" });
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}

export async function getAuthSession() {
  return await auth();
}

export async function updateProfileAction(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) return { error: "Unauthorized" };

  const name = formData.get("name") as string;
  const username = formData.get("username") as string;

  try {
    await db.update(users)
      .set({ name, username })
      .where(eq(users.id, session.user.id));
    
    revalidatePath("/settings");
    revalidatePath("/profile");
    return { success: true };
  } catch (error) {
    return { error: "Failed to update profile" };
  }
}

export async function changePasswordAction(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) return { error: "Unauthorized" };

  const currentPassword = formData.get("currentPassword") as string;
  const newPassword = formData.get("newPassword") as string;

  try {
    const user = await db.query.users.findFirst({
      where: eq(users.id, session.user.id),
    });

    if (!user || !user.password) return { error: "User not found" };

    const passwordsMatch = await bcrypt.compare(currentPassword, user.password);
    if (!passwordsMatch) return { error: "Incorrect current password" };

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await db.update(users)
      .set({ password: hashedPassword })
      .where(eq(users.id, session.user.id));

    return { success: true };
  } catch (error) {
    return { error: "Failed to change password" };
  }
}

export async function uploadComponent(formData: {
  title: string;
  category: string;
  tags: string;
  htmlCode: string;
  pureHtmlCode?: string;
  cssCode?: string;
  mode: "tailwind" | "pure-css";
}) {
  const session = await auth();
  const authorId = session?.user?.id;
  
  if (!authorId) {
    return { error: "You must be signed in to forge components." };
  }

  try {
    await db.insert(components).values({
      title: formData.title,
      description: `Category: ${formData.category}. Tags: ${formData.tags}`,
      htmlCode: formData.htmlCode,
      pureHtmlCode: formData.pureHtmlCode || null,
      cssCode: formData.cssCode || "/* Tailwind v4 Mode */",
      baseClass: formData.category.toLowerCase(),
      authorId: authorId,
      isFeatured: false,
    });

    revalidatePath("/explorer");
    revalidatePath("/profile");
    
    return { success: true };
  } catch (error) {
    console.error("Failed to upload component:", error);
    return { error: "Failed to forge component. Please check your database connection." };
  }
}

export async function getComponentsByCategory(category?: string) {
  try {
    const results = await db.query.components.findMany({
      where: category 
        ? (fields, { eq }) => eq(fields.baseClass, category.toLowerCase()) 
        : undefined,
      with: {
        author: {
          columns: {
            password: false,
          }
        },
      },
      orderBy: (fields, { desc }) => [desc(fields.createdAt)],
    });
    
    // Safety filter to ensure strict category matching if category is provided
    if (category) {
      const lowerCategory = category.toLowerCase();
      return results.filter(c => c.baseClass === lowerCategory);
    }
    
    return results;
  } catch (error) {
    console.error("Failed to fetch components:", error);
    return [];
  }
}

export async function getComponentById(id: string) {
  // Check if the ID is a valid UUID before querying the database
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!uuidRegex.test(id)) {
    console.log(`Invalid UUID format for ID: ${id}, skipping database query.`);
    return null;
  }

  try {
    const result = await db.query.components.findFirst({
      where: (fields, { eq }) => eq(fields.id, id),
      with: {
        author: {
          columns: {
            password: false,
          }
        },
      },
    });
    return result;
  } catch (error) {
    console.error("Failed to fetch component:", error);
    return null;
  }
}

export async function getUserProfile(userId: string) {
  try {
    const user = await db.query.users.findFirst({
      where: (fields, { eq }) => eq(fields.id, userId),
      columns: {
        password: false,
      },
      with: {
        components: {
          orderBy: (fields, { desc }) => [desc(fields.createdAt)],
        },
      },
    });
    return user;
  } catch (error) {
    console.error("Failed to fetch user profile:", error);
    return null;
  }
}

// Admin only action
export async function deleteComponent(componentId: string) {
  const session = await auth();
  // @ts-expect-error - role is added in session callback
  if (session?.user?.role !== "ADMIN") {
    return { error: "Unauthorized: Admin access required." };
  }

  try {
    await db.delete(components).where(eq(components.id, componentId));
    revalidatePath("/explorer");
    return { success: true };
  } catch (error) {
    console.error("Failed to delete component:", error);
    return { error: "Failed to delete component." };
  }
}
