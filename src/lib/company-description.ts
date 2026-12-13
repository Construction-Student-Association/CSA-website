/**
 * Fits a 3-across sponsor card (~350×230, 3:2) with name + link reserved,
 * using compact hover typography (≈13px, tight leading).
 * ~9 lines × ~48 chars ≈ 320–350; 320 leaves a small buffer.
 */
export const COMPANY_DESCRIPTION_MIN_CHARS = 80;
export const COMPANY_DESCRIPTION_MAX_CHARS = 320;

export function companyDescriptionHelpText() {
  return `Shown on the sponsors page when someone hovers your logo (${COMPANY_DESCRIPTION_MIN_CHARS}–${COMPANY_DESCRIPTION_MAX_CHARS} characters).`;
}

export function companyDescriptionStatus(text: string): {
  chars: number;
  tooShort: boolean;
  tooLong: boolean;
  message: string;
} {
  const chars = text.trim().length;
  const tooShort = chars > 0 && chars < COMPANY_DESCRIPTION_MIN_CHARS;
  const tooLong = chars > COMPANY_DESCRIPTION_MAX_CHARS;

  let message = `${chars} / ${COMPANY_DESCRIPTION_MAX_CHARS} characters`;
  if (tooLong) {
    message = `You're over the character limit (${chars}/${COMPANY_DESCRIPTION_MAX_CHARS}). Shorten your description before saving.`;
  } else if (tooShort) {
    message = `${chars} / ${COMPANY_DESCRIPTION_MAX_CHARS} characters · need at least ${COMPANY_DESCRIPTION_MIN_CHARS}`;
  }

  return { chars, tooShort, tooLong, message };
}
