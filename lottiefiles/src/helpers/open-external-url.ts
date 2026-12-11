/** Open a service-provided HTTPS destination without giving it access to the editor. */
export function openExternalUrl(value: unknown): boolean {
  if (typeof value !== 'string') return false;
  try {
    const url = new window.URL(value);
    if (url.protocol !== 'https:' || url.username || url.password) return false;
    window.open(url.href, '_blank', 'noopener,noreferrer');
    return true;
  } catch {
    return false;
  }
}
