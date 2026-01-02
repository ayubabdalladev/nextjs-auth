 "use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const name = (formData.get("name") as string)?.trim();
    const email = (formData.get("email") as string)?.trim();
    const password = formData.get("password") as string;
    const confirm = formData.get("confirm") as string;

    if (password !== confirm) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    // Basic validations
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const strongPasswordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/; // 8+ chars, letters & numbers
    if (!name || name.length < 2) {
      setError("Please enter your full name (min 2 chars)");
      setLoading(false);
      return;
    }
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      setLoading(false);
      return;
    }
    if (!strongPasswordRegex.test(password)) {
      setError("Use at least 8 characters with letters and numbers");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong");
      } else {
        // Redirect to login page on success
        router.push("/login");
      }
    } catch (err) {
      setError("An unexpected network error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-linear-to-b from-sky-50 via-white to-emerald-50">
      <div className="mx-auto flex min-h-screen max-w-5xl items-center justify-center px-6 py-12">
        <div className="grid w-full items-stretch gap-10 md:grid-cols-[0.9fr_1.1fr]">
          <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_30px_80px_-60px_rgba(15,23,42,0.8)] md:p-10">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
                Create account
              </p>
              <h2 className="text-3xl font-semibold text-slate-900">Sign up</h2>
              <p className="text-sm text-slate-600">
                Start your journey with a fresh account.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm text-slate-600">
                  Full name
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  className="h-11 rounded-xl border-slate-200 bg-slate-50 focus-visible:ring-emerald-500"
                  minLength={2}
                  autoComplete="name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm text-slate-600">
                  Email address
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="h-11 rounded-xl border-slate-200 bg-slate-50 focus-visible:ring-emerald-500"
                  autoComplete="email"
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
                  placeholder="Create a password"
                  className="h-11 rounded-xl border-slate-200 bg-slate-50 focus-visible:ring-emerald-500"
                  autoComplete="new-password"
                  pattern="^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z\\d]{8,}$"
                  title="At least 8 characters with letters and numbers"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm" className="text-sm text-slate-600">
                  Confirm password
                </Label>
                <Input
                  id="confirm"
                  name="confirm"
                  type="password"
                  placeholder="Repeat your password"
                  className="h-11 rounded-xl border-slate-200 bg-slate-50 focus-visible:ring-emerald-500"
                  autoComplete="new-password"
                  required
                />
              </div>

              {error && <p className="text-sm text-red-500">{error}</p>}

              <Button
                type="submit"
                disabled={loading}
                className="h-11 w-full rounded-xl bg-emerald-600 text-base font-semibold text-white hover:bg-emerald-500 disabled:bg-emerald-400"
              >
                {loading ? "Creating account..." : "Create account"}
              </Button>

              <div className="text-center text-xs text-slate-500">
                <span>Already have an account? </span>
                <Link href="/login" className="font-semibold text-emerald-600 hover:text-emerald-500">
                  Go to login
                </Link>
              </div>
            </form>
          </section>

          <section className="hidden flex-col justify-center rounded-3xl border border-emerald-100/70 bg-white/70 p-10 shadow-[0_24px_60px_-40px_rgba(16,185,129,0.45)] backdrop-blur md:flex">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
              New here
            </p>
            <h1 className="mt-4 text-4xl font-semibold text-slate-900">
              Build your space in minutes.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              A clean signup flow that feels calm and confident. Create your
              account and get started right away.
            </p>
            <div className="mt-10 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-6">
              <p className="text-sm font-medium text-emerald-700">
                Tip: Use a strong password with letters and numbers.
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
