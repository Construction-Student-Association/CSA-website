"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/button";
import { site } from "@/data/site";

export type MailField = {
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
  required?: boolean;
};

type MailFormProps = {
  title?: string;
  intro?: string;
  fields: MailField[];
  subject: string;
  to?: string;
  submitLabel?: string;
};

const control =
  "w-full rounded-xl border border-[#c3ccd1] bg-white px-4 py-[0.8rem] text-base text-charcoal [transition:border-color_200ms_ease-out,box-shadow_200ms_ease-out] focus-visible:border-steel focus-visible:shadow-[0_0_0_3px_rgb(69_87_98/0.25)] focus-visible:outline-none";

// There's no server behind this form, so it opens the visitor's email app
// with the message filled in. Nothing is sent anywhere until they press send there.
export default function MailForm({
  title,
  intro,
  fields,
  subject,
  to = site.email,
  submitLabel = "Send message",
}: MailFormProps) {
  const [opened, setOpened] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = fields
      .map((f) => {
        const value = data.get(f.name);
        const text = typeof value === "string" ? value : "";
        return `${f.label}: ${text}`;
      })
      .join("\n\n");
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form className="grid gap-4 rounded-2xl border border-line bg-white p-6" onSubmit={onSubmit}>
      {title && (
        <h2 className="font-head text-[clamp(1.6rem,3.5vw,2.25rem)] leading-[1.1] font-bold text-steel-dark">{title}</h2>
      )}
      {intro && <p className="mb-4">{intro}</p>}
      {fields.map((f) => (
        <div key={f.name}>
          <label
            htmlFor={`f-${f.name}`}
            className="mb-[0.4rem] block font-head text-[0.85rem] leading-none font-semibold tracking-[0.1em] uppercase"
          >
            {f.label}
          </label>
          {f.multiline ? (
            <textarea
              id={`f-${f.name}`}
              name={f.name}
              rows={5}
              required={f.required !== false}
              className={control}
            />
          ) : (
            <input
              id={`f-${f.name}`}
              name={f.name}
              type={f.type ?? "text"}
              autoComplete={f.autoComplete}
              required={f.required !== false}
              className={control}
            />
          )}
        </div>
      ))}
      <div>
        <Button type="submit">{submitLabel}</Button>
      </div>
      {opened && (
        <p className="text-[0.95rem] text-muted-light" role="status">
          Your email app should open with the message ready to send. If it didn’t, write to{" "}
          <a href={`mailto:${to}`} className="text-csa-red-dark underline">
            {to}
          </a>
          .
        </p>
      )}
    </form>
  );
}
