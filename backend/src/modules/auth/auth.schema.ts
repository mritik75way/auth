export {};
import { z } from "zod";

export const registerSchema = z.object({
  body: z.object({
    name: z.string().min(1).optional(),
    email: z.string().email().optional(),
    password: z.string().min(4).optional(),
    provider: z.string().optional(),
    token: z.string().optional()
  }).refine(
    (data) => (data.email && data.password && data.name) || (data.provider && data.token),
    { message: "Either name/email/password or provider/token must be provided" }
  )
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email().optional(),
    password: z.string().min(4).optional(),
    provider: z.string().optional(),
    token: z.string().optional()
  }).refine(
    (data) => (data.email && data.password) || (data.provider && data.token),
    { message: "Either email/password or provider/token must be provided" }
  )
});

export const forgotPasswordSchema = z.object({
  body: z.object({
    email: z.email()
  })
});

export const resetPasswordSchema = z.object({
  body: z.object({
    password: z.string().min(4)
  })
});
