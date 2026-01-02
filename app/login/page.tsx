import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-rose-50">
      <div className="mx-auto flex min-h-screen max-w-5xl items-center justify-center px-6 py-12">
        <div className="grid w-full items-stretch gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <section className="hidden flex-col justify-center rounded-3xl border border-amber-100/70 bg-white/70 p-10 shadow-[0_24px_60px_-40px_rgba(234,88,12,0.45)] backdrop-blur md:flex">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-600">
              Welcome back
            </p>
            <h1 className="mt-4 text-4xl font-semibold text-slate-900">
              Login to keep your momentum.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Secure access to your workspace with a clean, focused sign-in
              experience. No distractions, just clarity.
            </p>
            <div className="mt-10 rounded-2xl border border-amber-100 bg-amber-50/60 p-6">
              <p className="text-sm font-medium text-amber-700">
                Tip: Use the same email you registered with.
              </p>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_30px_80px_-60px_rgba(15,23,42,0.8)] md:p-10">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
                Sign in
              </p>
              <h2 className="text-3xl font-semibold text-slate-900">Login</h2>
              <p className="text-sm text-slate-600">
                Enter your email and password to continue.
              </p>
            </div>

            <form className="mt-8 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm text-slate-600">
                  Email address
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="h-11 rounded-xl border-slate-200 bg-slate-50 focus-visible:ring-amber-500"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm text-slate-600">
                  Password
                </Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  className="h-11 rounded-xl border-slate-200 bg-slate-50 focus-visible:ring-amber-500"
                  required
                />
              </div>

              <Button
                type="submit"
                className="h-11 w-full rounded-xl bg-amber-600 text-base font-semibold text-white hover:bg-amber-500"
              >
                Login
              </Button>

              <div className="text-center text-xs text-slate-500">
                <span>Don&apos;t have an account? </span>
                <Link href="/signup" className="font-semibold text-amber-600 hover:text-amber-500">
                  Go to signup
                </Link>
              </div>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
