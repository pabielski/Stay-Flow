export function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  return `${day}.${month}.${year}`;
}
export function formatTime(isoDateTime: string): string {
  return new Date(isoDateTime).toLocaleTimeString("pl-PL", {
    hour: "2-digit",
    minute: "2-digit",
  });
}
export function countMinutes(startIso: string, endIso: string): number {
  const millisecondsPerMinute = 60 * 1000;
  const difference = new Date(endIso).getTime() - new Date(startIso).getTime();
  return Math.round(difference / millisecondsPerMinute);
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

// "1 noc", "3 noce", "5 nocy"
export function formatNights(nights: number): string {
  if (nights === 1) return "1 noc";
  const lastDigit = nights % 10;
  const lastTwoDigits = nights % 100;
  if (
    lastDigit >= 2 &&
    lastDigit <= 4 &&
    (lastTwoDigits < 12 || lastTwoDigits > 14)
  ) {
    return `${nights} noce`;
  }
  return `${nights} nocy`;
}

export function formatDateTime(isoDateTime: string): string {
  return new Date(isoDateTime).toLocaleString("pl-PL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
