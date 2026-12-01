
"use client";

import { useActionState } from "react";
import Link from "next/link";
import { registerUser } from "./action";

const initialState = {
  error: null as string | null,
  success: false,
};

export default function RegisterPage() {
  const [state, formAction, pending] = useActionState(
    registerUser,
    initialState
  );

  return (
    <main className="min-h-screen bg-[#F2EFE7] text-[#20251F] flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="text-2xl font-semibold tracking-[0.2em]"
        >
          NOVA.
        </Link>

        <div className="mt-12">
          <p className="text-xs uppercase tracking-[0.25em] text-[#B94B37]">
            Join the NOVA community
          </p>

          <h1 className="mt-4 text-5xl font-serif">
            Create your account.
          </h1>

          <p className="mt-4 text-sm text-[#20251F]/65">
            A considered collection. A more personal experience.
          </p>
        </div>

        {state.success ? (
          <div className="mt-10 border border-[#20251F]/20 p-6">
            <h2 className="text-xl font-semibold">
              Account created!
            </h2>
            <p className="mt-2 text-sm">
              Your NOVA account is ready. You can now sign in.
            </p>
            <Link
              href="/login"
              className="mt-6 inline-block bg-[#20251F] px-6 py-3 text-sm text-[#F2EFE7]"
            >
              Continue to login
            </Link>
          </div>
        ) : (
          <form action={formAction} className="mt-10 space-y-6">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm">
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                className="w-full border border-[#20251F]/25 bg-transparent px-4 py-3 outline-none focus:border-[#20251F]"
                placeholder="Your full name"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="w-full border border-[#20251F]/25 bg-transparent px-4 py-3 outline-none focus:border-[#20251F]"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                minLength={8}
                maxLength={72}
                required
                className="w-full border border-[#20251F]/25 bg-transparent px-4 py-3 outline-none focus:border-[#20251F]"
                placeholder="At least 8 characters"
              />
            </div>

            {state.error && (
              <p role="alert" className="text-sm text-[#B94B37]">
                {state.error}
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="w-full bg-[#20251F] px-6 py-4 text-sm uppercase tracking-widest text-[#F2EFE7] transition hover:bg-[#B94B37] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {pending ? "Creating account..." : "Create account"}
            </button>
          </form>
        )}

        <p className="mt-8 text-sm text-[#20251F]/65">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold underline">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
