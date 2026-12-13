import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(50, "Name can not exceed 50 characters"),
  email: z
    .string()
    .min(1, "Email address is required")
    .trim()
    .toLowerCase()
    .pipe(z.email("Invalid email address")),
  password: z
    .string()
    .min(8, "Password must contain min 8 characters")
    .max(30, "Password can not exceed 30 characters")
    .regex(
      /^(?!.*\s)(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
      "Password must contain at least one uppercase letter, one lowercase letter, one number ,one special character and no spaces"
    ),
});

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email address is required")
    .trim()
    .toLowerCase()
    .pipe(z.email("Invalid email address")),
  password: z.string().min(1, "Password is required"),
});
