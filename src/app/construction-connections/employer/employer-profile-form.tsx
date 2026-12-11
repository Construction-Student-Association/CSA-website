"use client";

import { useEffect, useState } from "react";

import Button from "@/app/_components/button";
import { Card, H2, Section } from "@/app/_components/ui";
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
  const [phone, setPhone] = useState("");
  const [representative1, setRepresentative1] = useState("");
  const [representative2, setRepresentative2] = useState("");
  const [seekingMajors, setSeekingMajors] = useState<string[]>([]);
  const [seekingFor, setSeekingFor] = useState<string[]>([]);
  const [prefilled, setPrefilled] = useState(false);

  useEffect(() => {
    const ep = statusQuery.data?.employer;
    if (!ep || prefilled) return;
    setCompanyName(ep.company.name);
    setPhone(ep.phone ?? "");
    setRepresentative1(ep.representative1);
    setRepresentative2(ep.representative2 ?? "");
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
            update.mutate({
              companyName,
              phone,
              representative1,
              representative2: representative2 || undefined,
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
            Phone
            <input
              className={fieldClass}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-semibold">
            Representative 1
            <input
              className={fieldClass}
              value={representative1}
              onChange={(e) => setRepresentative1(e.target.value)}
              required
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-semibold">
            Representative 2 (optional)
            <input
              className={fieldClass}
              value={representative2}
              onChange={(e) => setRepresentative2(e.target.value)}
            />
          </label>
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
            <Button type="submit" disabled={update.isPending}>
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