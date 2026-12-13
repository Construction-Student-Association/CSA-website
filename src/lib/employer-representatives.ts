export function countEmployerRepresentatives(profile: {
  representative1: string;
  representative2?: string | null;
  representative3?: string | null;
  representative4?: string | null;
}) {
  return [
    profile.representative1,
    profile.representative2,
    profile.representative3,
    profile.representative4,
  ].filter((r) => r?.trim()).length;
}

export const PLATINUM_REP_NOTE =
  "Platinum sponsors receive 2 interview tables. List at least 2 representatives (up to 4 total — at least 1 per table, max 2 per table).";