"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

import CompanyLogoField from "@/app/construction-connections/employer/_components/company-logo-field";
import Button from "@/app/_components/button";
import PageHero from "@/app/_components/page-hero";
import { Card, H2, Section } from "@/app/_components/ui";
import {
  COMPANY_DESCRIPTION_MIN_CHARS,
  companyDescriptionHelpText,
  companyDescriptionStatus,
} from "@/lib/company-description";
import { PLATINUM_REP_NOTE } from "@/lib/employer-representatives";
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
  const [website, setWebsite] = useState("");
  const [description, setDescription] = useState("");
  const [logoObjectKey, setLogoObjectKey] = useState("");
  const [phone, setPhone] = useState("");
  const [representative1, setRepresentative1] = useState("");
  const [representative2, setRepresentative2] = useState("");
  const [representative3, setRepresentative3] = useState("");
  const [representative4, setRepresentative4] = useState("");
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

  const descStatus = companyDescriptionStatus(description);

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
              if (!logoObjectKey) return;
              if (descStatus.tooShort || descStatus.tooLong) return;
              if (seekingMajors.length === 0 || seekingFor.length === 0) return;
              complete.mutate({
                companyName,
                website,
                description,
                logoObjectKey,
                phone,
                representative1,
                representative2: representative2 || undefined,
                representative3: representative3 || undefined,
                representative4: representative4 || undefined,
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
              Company website
              <span className={helpClass}>Public company site linked from the sponsors page.</span>
              <input
                required
                type="text"
                inputMode="url"
                placeholder="https://www.example.com"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className={fieldClass}
              />
            </label>

            <label className="flex flex-col gap-1">
              Company description
              <span className={helpClass}>{companyDescriptionHelpText()}</span>
              <textarea
                required
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={fieldClass}
                aria-invalid={descStatus.tooLong || descStatus.tooShort}
              />
              <span
                className={
                  descStatus.tooLong || descStatus.tooShort
                    ? "text-sm text-csa-red"
                    : helpClass
                }
              >
                {descStatus.message}
              </span>
            </label>

            <CompanyLogoField
              logoObjectKey={logoObjectKey || null}
              onUploaded={setLogoObjectKey}
            />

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

            <fieldset className="flex flex-col gap-3">
              <legend className="font-semibold text-steel-dark">
                Company representatives
              </legend>
              <span className={helpClass}>{PLATINUM_REP_NOTE}</span>
              {[1, 2, 3, 4].map((n) => {
                const value =
                  n === 1
                    ? representative1
                    : n === 2
                      ? representative2
                      : n === 3
                        ? representative3
                        : representative4;
                const setValue =
                  n === 1
                    ? setRepresentative1
                    : n === 2
                      ? setRepresentative2
                      : n === 3
                        ? setRepresentative3
                        : setRepresentative4;
                return (
                  <label key={n} className="flex flex-col gap-1">
                    Representative {n}
                    {n === 1 ? " (required)" : " (optional)"}
                    <input
                      required={n === 1}
                      value={value}
                      onChange={(e) => setValue(e.target.value)}
                      className={fieldClass}
                    />
                  </label>
                );
              })}
            </fieldset>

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

            <Button
              type="submit"
              loading={complete.isPending}
              disabled={
                !logoObjectKey ||
                descStatus.tooShort ||
                descStatus.tooLong ||
                descStatus.chars < COMPANY_DESCRIPTION_MIN_CHARS ||
                seekingMajors.length === 0 ||
                seekingFor.length === 0
              }
            >
              Continue to sponsorship
            </Button>
          </form>
        </Card>
      </Section>
    </>
  );
}
