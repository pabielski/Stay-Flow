// "2026-12-10" → "10.12.2026". Plain string split, so no time zone can shift the day.
export function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  return `${day}.${month}.${year}`;
}
