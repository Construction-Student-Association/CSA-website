"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { signIn } from "next-auth/react";

import Button from "@/app/_components/button";
import PageHero from "@/app/_components/page-hero";
import { Card, H2, Section, textLink } from "@/app/_components/ui";
import { api } from "@/trpc/react";

export default function EmployerLoginPage() {
  const router = useRouter();
  const utils = api.useUtils();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError(null);

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      setPending(false);
      setError("Invalid email or password.");
      return;
    }

    await utils.invalidate();
    setPending(false);
    router.push("/construction-connections/employer/dashboard");
    router.refresh();
  }

  return (
    <>
      <PageHero title="Employer login" />
      <Section>
        <Card>
          <H2>Log in</H2>
          <form onSubmit={onSubmit} className="mt-4 flex max-w-lg flex-col gap-3">
            <label className="flex flex-col gap-1">
              Email
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded border border-steel px-3 py-2"
              />
            </label>
            <label className="flex flex-col gap-1">
              Password
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded border border-steel px-3 py-2"
              />
            </label>
            {error && <p className="text-csa-red">{error}</p>}
            <div className="flex flex-wrap gap-3">
              <Button type="submit" disabled={pending}>
                {pending ? "Logging in…" : "Log in"}
              </Button>
            </div>
          </form>
          <p className="mt-4">
            New here?{" "}
            <Link href="/construction-connections/employer/signup" className={textLink}>
              Create an account
            </Link>
          </p>
        </Card>
      </Section>
    </>
  );
}