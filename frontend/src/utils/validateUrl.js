export const MAX_URL_LENGTH = 2048;
const CONTROL_CHAR_REGEX = /[\u0000-\u001F\u007F]/;

// Only choose the wording after URL validation fails. Real links can contain SQL.
const SQL_HINTS = [
  /^(?:select\s+(?:\*|\d+;?$|\S.*\bfrom\s+\S)|union\s+(?:all\s+)?select\b)/i,
  /(?:^|;\s*)(?:insert\s+into|delete\s+from|update\s+\S+\s+set|drop\s+(?:table|database))\b/i,
  /(?:^|['")\d])\s*(?:or|and)\s+['"]?\w+['"]?\s*=\s*['"]?\w+/i,
];

function invalidFormat(input) {
  if (SQL_HINTS.some((pattern) => pattern.test(input))) {
    return { valid: false, title: 'SQL injection?', error: 'Nice try! Drop a link instead.', icon: 'privacy' };
  }
  return { valid: false, title: 'A little tangled!', error: 'Check the address. Try a link like example.com.' };
}

export function validateUrl(rawInput) {
  const trimmed = typeof rawInput === 'string' ? rawInput.trim() : '';
  if (!trimmed) {
    return { valid: false, title: 'Nothing to snip yet!', error: 'Paste a link to get started.', icon: 'link' };
  }

  if (trimmed.length > MAX_URL_LENGTH) {
    return { valid: false, title: 'That’s quite a strip!', error: `Use a link with ${MAX_URL_LENGTH} characters or fewer.` };
  }

  if (CONTROL_CHAR_REGEX.test(trimmed)) {
    return { valid: false, title: 'A stray mark slipped in.', error: 'Remove hidden characters and try again.' };
  }

  const hasScheme = /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed);
  const candidate = hasScheme ? trimmed : `https://${trimmed}`;

  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    return invalidFormat(trimmed);
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { valid: false, title: 'Can’t cut this one.', error: 'Use a link starting with http:// or https://.' };
  }

  if (parsed.username || parsed.password) {
    return { valid: false, title: 'Keep those details private.', error: 'Remove the username and password from the link.', icon: 'privacy' };
  }

  if (!parsed.hostname || (!parsed.hostname.includes('.') && parsed.hostname !== 'localhost')) {
    return invalidFormat(trimmed);
  }

  return { valid: true, url: parsed.href };
}
