import { z } from "zod";

export const UserRoleSchema = z.enum(["USER", "ADMIN"]);

export const UserSchema = z.object({
  id: z.string(),
  name: z.string().optional(),
  email: z.string().email().optional(),
  image: z.string().url().optional(),
  username: z.string().min(3).max(50).optional(),
  role: UserRoleSchema,
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const ComponentSchema = z.object({
  id: z.string().uuid(),
  authorId: z.string(),
  title: z.string().min(1).max(255),
  description: z.string().optional(),
  htmlCode: z.string(),
  cssCode: z.string(),
  baseClass: z.string().min(1),
  isFeatured: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const CreateComponentSchema = ComponentSchema.omit({
  id: true,
  authorId: true,
  createdAt: true,
  updatedAt: true,
});

export const UpdateComponentSchema = CreateComponentSchema.partial();

export type User = z.infer<typeof UserSchema>;
export type Component = z.infer<typeof ComponentSchema>;
export type CreateComponent = z.infer<typeof CreateComponentSchema>;
export type UpdateComponent = z.infer<typeof UpdateComponentSchema>;
