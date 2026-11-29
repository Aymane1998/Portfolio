// lib/format.ts

const monthFormatter = new Intl.DateTimeFormat("fr-FR", {
  month: "short",
  year: "numeric",
});

/** "2023-02" → "Févr 2023" */
export function formatMonth(value: string): string {
  const [year, month] = value.split("-").map(Number);
  const date = new Date(year, month - 1); // heure locale → pas de décalage de fuseau

  const formatted = monthFormatter.format(date).replace(".", ""); // "févr. 2023" → "févr 2023"
  return formatted.charAt(0).toUpperCase() + formatted.slice(1); // → "Févr 2023"
}

/** ("2023-02", "2026-10") → "Févr 2023 — Oct 2026" | ("2023-02", null) → "Févr 2023 — Présent" */
export function formatPeriod(start: string, end: string | null): string {
  return `${formatMonth(start)} — ${end ? formatMonth(end) : "Présent"}`;
}
