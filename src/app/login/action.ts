
"use server";

import { signIn } from "@/auth";
import { AuthError } from "next-auth";

type LoginState = {
  error: string | null;
};

export async function loginUser(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/",
    });

    return { error: null };
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        error: "Invalid email or password. Please try again.",
      };
    }

    throw error;
  }
}
