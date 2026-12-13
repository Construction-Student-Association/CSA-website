"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { signIn, useSession } from "next-auth/react";

import Button from "@/app/_components/button";
import PageHero from "@/app/_components/page-hero";
import { Card, H2, Section, textLink } from "@/app/_components/ui";

export default function AdminLoginPage() {
  const router = useRouter();
  const { status, data: session } = useSession();
  const [ucId, setUcId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (status === "authenticated" && session?.user?.role === "ADMIN") {
      router.replace("/admin");
    }
  }, [status, session?.user?.role, router]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError(null);

    const res = await signIn("admin", {
      ucId,
      password,
      redirect: false,
    });

    setPending(false);
    if (res?.error) {
      setError("Login failed. Check your username and password.");
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <>
      <PageHero title="Officer login" />
      <Section>
        <Card>
          <div className="max-w-md">
            <H2>Executive sign-in</H2>
            <p className="mt-2 text-sm text-steel">
              Use your officer email, or just the part before @.
            </p>
            <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-3">
              <label className="flex flex-col gap-1">
                Email or username
                <input
                  type="text"
                  required
                  autoComplete="username"
                  value={ucId}
                  onChange={(e) => setUcId(e.target.value)}
                  placeholder="name@example.com"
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
              <Button type="submit" disabled={pending}>
                {pending ? "Signing in…" : "Log in"}
              </Button>
            </form>
            <p className="mt-4 text-sm">
              <Link href="/login" className={textLink}>
                Back to login options
              </Link>
            </p>
          </div>
        </Card>
      </Section>
    </>
  );
}
