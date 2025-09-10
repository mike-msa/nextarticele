import { z } from "zod/v4";

export const articleSchema = z.object({
  title: z
    .string({
      error: "title is reqired",
    })
    .min(2, { message: "العنوان يجب أن يحتوي على حرفين على الأقل" }),
  description: z
    .string()
    .min(10, { message: "المحتوى يجب أن يحتوي على 10 أحرف على الأقل" }),
  // .regex(/^[A-Za-zأ-ي ]+$/, {
  //   message: "المحتوى يجب أن يحتوي على أحرف فقط (عربية أو إنجليزية)",
  // }),
});

export const registerSchema = z.object({
  username: z
    .string()
    .min(2, { message: "you must enter at leas 2 char" })
    .max(100),
  email: z.email().min(3).max(100),
  password: z.string().min(6),
});

export const userSchema = z.object({
  email: z.email().min(3).max(100),
  password: z.string().min(6),
});

export const createCommentSchema = z.object({
  text: z.string().min(2).max(500),
  articleId: z.number(),
});

export const UpdateregisterSchema = z.object({
  username: z
    .string()
    .min(2, { message: "you must enter at leas 2 char" })
    .max(100)
    .optional(),
  email: z.email().min(3).max(100).optional(),
  password: z.string().min(6).optional(),
});
