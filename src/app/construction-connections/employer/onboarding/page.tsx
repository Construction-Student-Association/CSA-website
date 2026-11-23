"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

import Button from "@/app/_components/button";
import PageHero from "@/app/_components/page-hero";
import { Card, H2, Section } from "@/app/_components/ui";
import { SEEKING_FOR, SEEKING_MAJORS } from "@/data/employer-options";
import { api } from "@/trpc/react";

const fieldClass = "rounded border border-steel px-3 py-2";
const helpClass = "text-sm text-steel";

export default function EmployerOnboardingPage() {
  const router = useRouter();
  const { status } = useSession();
  const utils = api.useUtils();

  const statusQuery = api.employer.getOnboardingStatus.useQuery(undefined, {
    enabled: status === "authenticated",
  });

  const complete = api.employer.completeOnboarding.useMutation({
    onSuccess: async () => {
      await utils.employer.getOnboardingStatus.invalidate();
      router.push("/construction-connections/employer/dashboard");
    },
  });

  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [representative1, setRepresentative1] = useState("");
  const [representative2, setRepresentative2] = useState("");
  const [seekingMajors, setSeekingMajors] = useState<string[]>([]);
  const [seekingFor, setSeekingFor] = useState<string[]>([]);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/construction-connections/employer/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (statusQuery.data?.complete) {
      router.replace("/construction-connections/employer/dashboard");
    }
  }, [statusQuery.data?.complete, router]);

  function toggle(list: string[], value: string, setList: (v: string[]) => void) {
    setList(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);
  }

  if (status === "loading" || statusQuery.isLoading) {
    return (
      <>
        <PageHero title="Employer Registration" />
        <Section>
          <p>Loading…</p>
        </Section>
      </>
    );
  }

  return (
    <>
      <PageHero title="Employer Registration" />
      <Section>
        <Card>
          <H2>Employer Registration</H2>
          <p className="mb-4 text-steel">
            Tell us about your company.
          </p>

          <form
            className="mt-4 flex max-w-xl flex-col gap-5"
            onSubmit={(e) => {
              e.preventDefault();
              complete.mutate({
                companyName,
                phone,
                representative1,
                representative2: representative2 || undefined,
                seekingMajors,
                seekingFor,
              });
            }}
          >
            <label className="flex flex-col gap-1">
              Company Name
              <span className={helpClass}>Official company name as it should appear at the event.</span>
              <input
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-1">
              Phone
              <span className={helpClass}>Best number for day-of coordination.</span>
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-1">
              Email
              <span className={helpClass}>Contact email for Construction Connections updates.</span>
              <input
                required
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-1">
              Company Representative 1
              <span className={helpClass}>Primary representative attending the event.</span>
              <input
                required
                value={representative1}
                onChange={(e) => setRepresentative1(e.target.value)}
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-1">
              Company Representative 2
              <span className={helpClass}>Optional second representative.</span>
              <input
                value={representative2}
                onChange={(e) => setRepresentative2(e.target.value)}
                className={fieldClass}
              />
            </label>

            <fieldset className="flex flex-col gap-2">
              <legend className="font-semibold text-steel-dark">Seeking students studying</legend>
              <span className={helpClass}>Check all that apply.</span>
              {SEEKING_MAJORS.map((m) => (
                <label key={m.value} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={seekingMajors.includes(m.value)}
                    onChange={() => toggle(seekingMajors, m.value, setSeekingMajors)}
                  />
                  {m.label}
                </label>
              ))}
            </fieldset>

            <fieldset className="flex flex-col gap-2">
              <legend className="font-semibold text-steel-dark">Seeking students for</legend>
              <span className={helpClass}>Check all that apply.</span>
              {SEEKING_FOR.map((o) => (
                <label key={o.value} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={seekingFor.includes(o.value)}
                    onChange={() => toggle(seekingFor, o.value, setSeekingFor)}
                  />
                  {o.label}
                </label>
              ))}
            </fieldset>

            {complete.error && (
              <p className="text-csa-red">{complete.error.message}</p>
            )}

            <Button type="button" href="/construction-connections/employer/dashboard">
                Continue to sponsorship
            </Button>
          </form>
        </Card>
      </Section>
    </>
  );
}