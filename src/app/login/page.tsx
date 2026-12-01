
"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginUser } from "./action";

const initialState = {
  error: null as string | null,
};

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(
    loginUser,
    initialState
  );

  return (
    <main className="min-h-screen bg-[#F2EFE7] text-[#20251F] flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <Link href="/" className="text-2xl font-semibold tracking-[0.2em]">
          NOVA.
        </Link>

        <div className="mt-12">
          <p className="text-xs uppercase tracking-[0.25em] text-[#B94B37]">
            Welcome back
          </p>

          <h1 className="mt-4 text-5xl font-serif">
            Good to see you.
          </h1>

          <p className="mt-4 text-sm text-[#20251F]/65">
            Sign in to continue your NOVA experience.
          </p>
        </div>

        <form action={formAction} className="mt-10 space-y-6">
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
              autoComplete="current-password"
              required
              className="w-full border border-[#20251F]/25 bg-transparent px-4 py-3 outline-none focus:border-[#20251F]"
              placeholder="Your password"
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
            {pending ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="mt-8 text-sm text-[#20251F]/65">
          Don't have an account?{" "}
          <Link href="/register" className="font-semibold underline">
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}
