export const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

export type Weekday = (typeof WEEKDAYS)[number];

export function displayDateToInputValue(date: string): string {
  if (!date.trim()) return "";

  const parts = date.trim().split(/\s+/);
  if (parts.length >= 3) {
    const day = Number.parseInt(parts[0], 10);
    const year = Number.parseInt(parts[2], 10);
    const monthIndex = new Date(`${parts[1]} 1, ${year}`).getMonth();

    if (!Number.isNaN(day) && !Number.isNaN(year) && !Number.isNaN(monthIndex)) {
      return `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    }
  }

  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "";

  const year = parsed.getFullYear();
  const month = String(parsed.getMonth() + 1).padStart(2, "0");
  const day = String(parsed.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function inputValueToDisplayDate(value: string): string {
  if (!value) return "";

  const [year, month, day] = value.split("-").map(Number);
  if ([year, month, day].some((part) => Number.isNaN(part))) return "";

  const date = new Date(year, month - 1, day);
  const monthLabel = date.toLocaleString("en-US", { month: "short" });
  return `${date.getDate()} ${monthLabel} ${year}`;
}

export function getWeekdayFromInputDate(value: string): Weekday {
  if (!value) return "Monday";

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return WEEKDAYS[date.getDay()] ?? "Monday";
}

export function twelveHourToInput(value: string): string {
  const match = value.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return "";

  let hours = Number.parseInt(match[1], 10);
  const minutes = match[2];
  const meridiem = match[3].toUpperCase();

  if (meridiem === "PM" && hours !== 12) hours += 12;
  if (meridiem === "AM" && hours === 12) hours = 0;

  return `${String(hours).padStart(2, "0")}:${minutes}`;
}

export function inputToTwelveHour(value: string): string {
  if (!value) return "";

  const [hoursPart, minutesPart] = value.split(":");
  const hours = Number.parseInt(hoursPart, 10);
  const minutes = Number.parseInt(minutesPart, 10);

  if (Number.isNaN(hours) || Number.isNaN(minutes)) return "";

  const meridiem = hours >= 12 ? "PM" : "AM";
  const hours12 = hours % 12 || 12;
  return `${hours12}:${String(minutes).padStart(2, "0")} ${meridiem}`;
}

export function displayTimeRangeToInputs(time: string): { start: string; end: string } {
  const [start = "", end = ""] = time.split("-").map((part) => part.trim());
  return {
    start: twelveHourToInput(start),
    end: twelveHourToInput(end),
  };
}

export function inputsToDisplayTimeRange(start: string, end: string): string {
  const startLabel = inputToTwelveHour(start);
  const endLabel = inputToTwelveHour(end);

  if (!startLabel && !endLabel) return "";
  if (!endLabel) return startLabel;
  if (!startLabel) return endLabel;

  return `${startLabel} - ${endLabel}`;
}
