
import { z } from "zod";

export const loginSchema = z.object({
    email: z
        .string()
        .trim()
        .email("Please enter a valid email address")
        .max(150, "Email must not exceed 150 characters"),

    password: z
        .string()
        .min(1, "Password is required")
        .max(128, "Password is too long"),
});

export type LoginInput = z.infer<typeof loginSchema>;
