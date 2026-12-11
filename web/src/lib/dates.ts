export function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  return `${day}.${month}.${year}`;
}
export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
export function countNights(checkInDate: string, checkOutDate: string): number {
  const [inYear, inMonth, inDay] = checkInDate.split("-").map(Number);
  const [outYear, outMonth, outDay] = checkOutDate.split("-").map(Number);
  const millisecondsPerDay = 24 * 60 * 60 * 1000;
  const difference =
    Date.UTC(outYear, outMonth - 1, outDay) -
    Date.UTC(inYear, inMonth - 1, inDay);
  return Math.round(difference / millisecondsPerDay);
}
