import { useState, type FormEvent } from "react";
import { Button } from "./button";

export type UserProfile = {
  name: string;
  email: string;
};

type LoginPageProps = {
  onLogin: (profile: UserProfile) => void;
};

export function LoginPage({ onLogin }: LoginPageProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !email.trim() || password.length < 6) {
      setError(
        "Enter your name, a valid email, and a password of 6+ characters.",
      );
      return;
    }

    onLogin({ name: name.trim(), email: email.trim().toLowerCase() });
  }

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-10 text-zinc-100 sm:grid sm:place-items-center">
      <section className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 shadow-2xl shadow-black/30 sm:grid-cols-[1.05fr_0.95fr]">
        <div className="relative hidden min-h-[580px] overflow-hidden bg-violet-950 p-10 sm:flex sm:flex-col sm:justify-between">
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-200">
              Daily practice
            </p>
            <h1 className="mt-8 max-w-sm text-5xl font-semibold leading-tight tracking-tight">
              Small steps. A steadier you.
            </h1>
          </div>
          <p className="relative max-w-sm text-lg leading-8 text-violet-100/75">
            Keep the promises you make to yourself visible, simple, and moving
            forward.
          </p>
        </div>

        <div className="p-7 sm:p-12">
          <div className="mb-10">
            <p className="text-sm font-medium text-violet-400">Habit Tracker</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              Welcome back
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Sign in to pick up where you left off.
            </p>
          </div>

          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <label className="flex flex-col gap-2 text-sm font-medium text-zinc-300">
              Your name
              <input
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-zinc-100 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                placeholder="Olaniyi Boluwatife"
                autoComplete="name"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm font-medium text-zinc-300">
              Email address
              <input
                required
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-zinc-100 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                placeholder="olaniyi@example.com"
                autoComplete="email"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm font-medium text-zinc-300">
              Password
              <input
                required
                minLength={6}
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-zinc-100 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                placeholder="6 or more characters"
                autoComplete="current-password"
              />
            </label>

            {error && (
              <p className="text-sm text-red-400" role="alert">
                {error}
              </p>
            )}

            <Button
              className="mt-2 rounded-xl px-4 py-3 text-sm font-semibold"
              type="submit"
            >
              Sign in
            </Button>
          </form>

          <p className="mt-8 text-center text-xs leading-5 text-zinc-500">
            Your profile stays on this device for this demo.
          </p>
        </div>
      </section>
    </main>
  );
}
