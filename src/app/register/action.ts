
"use server";

import { z } from "zod";
import { db } from "@/prisma/db";
import { hashPassword } from "@/lib/password";

type RegisterState = {
  error: string | null;
  success: boolean;
};

const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters."),
  email: z.string().trim().email("Enter a valid email address.")
    .transform((value) => value.toLowerCase()),
  password: z.string().min(8, "Password must be at least 8 characters.")
    .max(72, "Password is too long."),
});

export async function registerUser(
  _prevState: RegisterState,
  formData: FormData
): Promise<RegisterState> {
  const result = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!result.success) {
    return {
      error: result.error.issues[0].message,
      success: false,
    };
  }

  const { name, email, password } = result.data;

  try {
    const existingUser = await db.orm.public.User
      .whereUnique({ email })
      .first();

    if (existingUser) {
      return {
        error: "An account with this email already exists.",
        success: false,
      };
    }

    const passwordHash = await hashPassword(password);

    await db.orm.public.User.create({
      name,
      email,
      passwordHash,
    });

    return { error: null, success: true };
  } catch {
    return {
      error: "Unable to create your account. Please try again.",
      success: false,
    };
  }
}
