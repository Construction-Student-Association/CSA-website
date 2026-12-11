export const SEEKING_MAJORS = [
  { value: "const", label: "Construction Management" },
  { value: "civil", label: "Civil Engineering" },
  { value: "arch", label: "Architectural Engineering" },
] as const;

/** Collapse stored major strings (value, label, or legacy text) into one canonical key. */
export function normalizeSeekingMajor(raw: string | null | undefined) {
  if (!raw?.trim()) return "unknown";
  const t = raw.trim();
  const exact = SEEKING_MAJORS.find((m) => m.value === t);
  if (exact) return exact.value;
  const lower = t.toLowerCase();
  const byLabel = SEEKING_MAJORS.find((m) => m.label.toLowerCase() === lower);
  if (byLabel) return byLabel.value;
  const byValue = SEEKING_MAJORS.find((m) => m.value.toLowerCase() === lower);
  if (byValue) return byValue.value;
  return "unknown";
}

export const SEEKING_FOR = [
  { value: "full_time", label: "Full-time" },
  { value: "co_op", label: "Co-op" },
  { value: "internship", label: "Internship" },
  { value: "part_time", label: "Part-time" },
] as const;