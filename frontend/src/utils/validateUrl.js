export const MAX_URL_LENGTH = 2048;
const CONTROL_CHAR_REGEX = /[\u0000-\u001F\u007F]/;

export function validateUrl(rawInput) {
  if (typeof rawInput !== 'string') {
    return { valid: false, error: 'Please enter a valid URL first.' };
  }

  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter a valid URL first.' };
  }

  if (trimmed.length > MAX_URL_LENGTH) {
    return { valid: false, error: `URL must be ${MAX_URL_LENGTH} characters or fewer.` };
  }

  if (CONTROL_CHAR_REGEX.test(trimmed)) {
    return { valid: false, error: 'URL contains invalid characters.' };
  }

  const hasScheme = /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed);
  const candidate = hasScheme ? trimmed : `https://${trimmed}`;

  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    return { valid: false, error: 'Invalid format! Please enter a real URL (e.g., example.com).' };
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { valid: false, error: 'Only HTTP and HTTPS URLs are supported.' };
  }

  if (parsed.username || parsed.password) {
    return { valid: false, error: 'URLs with embedded credentials are not allowed.' };
  }

  if (!parsed.hostname || (!parsed.hostname.includes('.') && parsed.hostname !== 'localhost')) {
    return { valid: false, error: 'Invalid format! Please enter a real URL (e.g., example.com).' };
  }

  return { valid: true, url: parsed.href };
}
