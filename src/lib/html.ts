/** Escape text for safe interpolation into HTML (email bodies, etc.). */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Collapse line breaks so a value is safe to use in an email subject/header. */
export function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}
