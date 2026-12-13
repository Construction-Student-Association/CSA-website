/** Normalize employer-entered websites to absolute https URLs. */
export function normalizeCompanyWebsite(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return trimmed;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function companyLogoUrl(companyId: string) {
  return `/api/company-logos/${companyId}`;
}
