
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";

import { db } from "@/prisma/db";
import { verifyPassword } from "@/lib/password";

const loginSchema = z.object({
  email: z.string().email().transform((value) => value.toLowerCase()),
  password: z.string().min(1),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },

      async authorize(credentials) {
        const validatedCredentials =
          loginSchema.safeParse(credentials);

        if (!validatedCredentials.success) {
          return null;
        }

        const { email, password } = validatedCredentials.data;

        const user = await db.orm.public.User
          .whereUnique({ email })
          .first();

        if (!user || !user.passwordHash) {
          return null;
        }

        const passwordIsValid = await verifyPassword(
          password,
          user.passwordHash
        );

        if (!passwordIsValid) {
          return null;
        }

       return {
  id: String(user.id),
  name: user.name,
  email: user.email,
  role: user.role,
};
      },
    }),
  ],

  
session: {
  strategy: "jwt",
},

callbacks: {
  async jwt({ token, user }) {
    if (user) {
      token.id = String(user.id);
      token.role = user.role;
    }

    return token;
  },

  async session({ session, token }) {
    if (session.user) {
      session.user.id = token.id;
      session.user.role = token.role;
    }

    return session;
  },
},

});
