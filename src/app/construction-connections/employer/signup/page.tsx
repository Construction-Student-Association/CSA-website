"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { signIn } from "next-auth/react";

import Button from "@/app/_components/button";
import PageHero from "@/app/_components/page-hero";
import { Card, H2, Section, textLink } from "@/app/_components/ui";
import { api } from "@/trpc/react";

export default function EmployerSignupPage() {
  const router = useRouter();
  const landing = api.cc.publicLanding.useQuery();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);

  const register = api.employer.register.useMutation({
    onSuccess: async (_data, variables) => {
      const res = await signIn("credentials", {
        email: variables.email,
        password: variables.password,
        redirect: false,
      });
      if (res?.error) {
        setError("Account created, but automatic login failed. Please log in.");
        router.push("/construction-connections/employer/login");
        return;
      }
      router.push("/construction-connections/employer/onboarding");
      router.refresh();
    },
    onError: (err) => setError(err.message),
  });

  const signupOpen = landing.data?.employerSignupOpen ?? false;

  if (landing.isPending) {
    return (
      <>
        <PageHero title="Create employer account" />
        <Section>
          <Card>Loading…</Card>
        </Section>
      </>
    );
  }

  if (landing.isError) {
    return (
      <>
        <PageHero title="Create employer account" />
        <Section>
          <Card>
            <H2>Couldn&apos;t load registration status</H2>
            <p className="mt-2 text-csa-red">{landing.error.message}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button type="button" onClick={() => void landing.refetch()}>
                Try again
              </Button>
              <Button href="/construction-connections" variant="ghost">
                Back
              </Button>
            </div>
          </Card>
        </Section>
      </>
    );
  }

  if (!signupOpen) {
    return (
      <>
        <PageHero title="Create employer account" />
        <Section>
          <Card>
            <H2>Registration is closed</H2>
            <p className="mt-2 text-steel">
              Employer accounts can only be created while registration is open
              and tables are available. Log in anytime if you already have an
              account.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button href="/construction-connections/employer/login">
                Log in
              </Button>
              <Button href="/construction-connections" variant="ghost">
                Back
              </Button>
            </div>
          </Card>
        </Section>
      </>
    );
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    register.mutate({
      email: email.trim().toLowerCase(),
      password,
    });
  }

  return (
    <>
      <PageHero title="Create employer account" />
      <Section>
        <Card>
          <H2>Sign up</H2>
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
              Password (at least 10 characters)
              <input
                type="password"
                required
                minLength={10}
                maxLength={72}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded border border-steel px-3 py-2"
              />
            </label>
            <label className="flex flex-col gap-1">
              Confirm password
              <input
                type="password"
                required
                autoComplete="new-password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="rounded border border-steel px-3 py-2"
              />
            </label>
            {error && <p className="text-csa-red">{error}</p>}
            <div className="flex flex-wrap gap-3">
              <Button type="submit" loading={register.isPending}>
                Create account
              </Button>
            </div>
          </form>
          <p className="mt-4">
            Already have an account?{" "}
            <Link
              href="/construction-connections/employer/login"
              className={textLink}
            >
              Log in
            </Link>
          </p>
        </Card>
      </Section>
    </>
  );
}