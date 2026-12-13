"use client";

import { useEffect, useState } from "react";

import CompanyLogoField from "@/app/construction-connections/employer/_components/company-logo-field";
import Button from "@/app/_components/button";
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

type Props = {
  onDone: () => void;
};

export default function EmployerProfileForm({ onDone }: Props) {
  const utils = api.useUtils();
  const statusQuery = api.employer.getOnboardingStatus.useQuery();
  const update = api.employer.updateProfile.useMutation({
    onSuccess: async () => {
      await utils.employer.getOnboardingStatus.invalidate();
      await utils.sponsorship.getDashboard.invalidate();
      onDone();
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
  const [prefilled, setPrefilled] = useState(false);

  useEffect(() => {
    const ep = statusQuery.data?.employer;
    if (!ep || prefilled) return;
    setCompanyName(ep.company.name);
    setWebsite(ep.company.website ?? "");
    setDescription(ep.company.description ?? "");
    setLogoObjectKey(ep.company.logoObjectKey ?? "");
    setPhone(ep.phone ?? "");
    setRepresentative1(ep.representative1);
    setRepresentative2(ep.representative2 ?? "");
    setRepresentative3(ep.representative3 ?? "");
    setRepresentative4(ep.representative4 ?? "");
    setSeekingMajors(ep.seekingMajors);
    setSeekingFor(ep.seekingFor);
    setPrefilled(true);
  }, [statusQuery.data, prefilled]);

  function toggle(
    list: string[],
    value: string,
    setList: (v: string[]) => void,
  ) {
    setList(
      list.includes(value)
        ? list.filter((x) => x !== value)
        : [...list, value],
    );
  }

  const companyId = statusQuery.data?.employer?.companyId;
  const descStatus = companyDescriptionStatus(description);

  return (
    <Section>
      <Card>
        <H2>Edit your information</H2>
        <p className="mb-4 text-steel">
          Update your company profile for Construction Connections.
        </p>
        <form
          className="mt-4 flex max-w-xl flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            if (!logoObjectKey) return;
            if (descStatus.tooShort || descStatus.tooLong) return;
            update.mutate({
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
          <label className="flex flex-col gap-1 text-sm font-semibold">
            Company name
            <input
              className={fieldClass}
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              required
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-semibold">
            Company website
            <input
              className={fieldClass}
              type="text"
              inputMode="url"
              placeholder="https://www.example.com"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              required
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-semibold">
            Company description
            <span className="text-sm font-normal text-steel">
              {companyDescriptionHelpText()}
            </span>
            <textarea
              className={fieldClass}
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              aria-invalid={descStatus.tooLong || descStatus.tooShort}
            />
            <span
              className={
                descStatus.tooLong || descStatus.tooShort
                  ? "text-sm font-normal text-csa-red"
                  : "text-sm font-normal text-steel"
              }
            >
              {descStatus.message}
            </span>
          </label>
          <CompanyLogoField
            logoObjectKey={logoObjectKey || null}
            companyId={companyId}
            onUploaded={setLogoObjectKey}
            required={!logoObjectKey}
          />
          <label className="flex flex-col gap-1 text-sm font-semibold">
            Phone
            <input
              className={fieldClass}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </label>
          <fieldset className="flex flex-col gap-3">
            <legend className="text-sm font-semibold">Representatives</legend>
            <p className="text-sm font-normal text-steel">{PLATINUM_REP_NOTE}</p>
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
                <label key={n} className="flex flex-col gap-1 text-sm font-semibold">
                  Representative {n}
                  {n === 1 ? " (required)" : " (optional)"}
                  <input
                    className={fieldClass}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    required={n === 1}
                  />
                </label>
              );
            })}
          </fieldset>
          <fieldset>
            <legend className="text-sm font-semibold">Seeking majors</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {SEEKING_MAJORS.map((m) => (
                <label key={m.value} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={seekingMajors.includes(m.value)}
                    onChange={() =>
                      toggle(seekingMajors, m.value, setSeekingMajors)
                    }
                  />
                  {m.label}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="text-sm font-semibold">Hiring for</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {SEEKING_FOR.map((m) => (
                <label key={m.value} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={seekingFor.includes(m.value)}
                    onChange={() =>
                      toggle(seekingFor, m.value, setSeekingFor)
                    }
                  />
                  {m.label}
                </label>
              ))}
            </div>
          </fieldset>
          {update.error && (
            <p className="text-sm text-csa-red">{update.error.message}</p>
          )}
          <div className="flex flex-wrap gap-3">
            <Button
              type="submit"
              disabled={
                update.isPending ||
                !logoObjectKey ||
                descStatus.tooShort ||
                descStatus.tooLong ||
                descStatus.chars < COMPANY_DESCRIPTION_MIN_CHARS
              }
            >
              {update.isPending ? "Saving…" : "Save changes"}
            </Button>
            <Button type="button" variant="ghost" onClick={onDone}>
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </Section>
  );
}
