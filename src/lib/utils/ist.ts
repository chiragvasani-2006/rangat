export const IST_TIME_ZONE = "Asia/Kolkata";
export const IST_OFFSET_SUFFIX = "+05:30";

const HAS_TIMEZONE_RE = /(Z|[+-]\d{2}:\d{2})$/i;
const DATE_ONLY_RE = /^\d{4}-\d{2}-\d{2}$/;
const DATE_TIME_NO_SEC_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;
const DATE_TIME_WITH_SEC_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?$/;

/**
 * Normalizes an ISO date/datetime string so naive values are interpreted
 * explicitly in India Standard Time (+05:30), never the host timezone.
 */
export function normalizeIstIso(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return "";
  if (HAS_TIMEZONE_RE.test(trimmed)) return trimmed;
  if (DATE_ONLY_RE.test(trimmed)) return `${trimmed}T00:00:00${IST_OFFSET_SUFFIX}`;
  if (DATE_TIME_NO_SEC_RE.test(trimmed)) return `${trimmed}:00${IST_OFFSET_SUFFIX}`;
  if (DATE_TIME_WITH_SEC_RE.test(trimmed)) return `${trimmed}${IST_OFFSET_SUFFIX}`;
  return trimmed;
}

export function parseIstDate(input: string): Date | null {
  const normalized = normalizeIstIso(input);
  if (!normalized) return null;
  const timestamp = Date.parse(normalized);
  if (Number.isNaN(timestamp)) return null;
  return new Date(timestamp);
}

export function formatIstDate(input: string): string {
  const date = parseIstDate(input);
  if (!date) return input;
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: IST_TIME_ZONE,
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function formatIstTime(input: string): string {
  const date = parseIstDate(input);
  if (!date) return "";
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: IST_TIME_ZONE,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

export function formatIstDateTime(input: string): string {
  const date = parseIstDate(input);
  if (!date) return input;
  return `${formatIstDate(input)}, ${formatIstTime(input)} IST`;
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

export function getCountdownParts(
  targetIso: string,
  nowMs: number,
): CountdownParts | null {
  const targetDate = parseIstDate(targetIso);
  if (!targetDate) return null;

  const diffMs = targetDate.getTime() - nowMs;
  if (diffMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isPast: false };
}

export interface ElapsedParts {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  hours: number;
  minutes: number;
  seconds: number;
  isFuture: boolean;
}

function getIstCalendarParts(timestamp: number): {
  year: number;
  month: number;
  day: number;
} {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: IST_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(timestamp));

  const year = Number(parts.find((p) => p.type === "year")?.value ?? 0);
  const month = Number(parts.find((p) => p.type === "month")?.value ?? 1);
  const day = Number(parts.find((p) => p.type === "day")?.value ?? 1);
  return { year, month, day };
}

function daysInMonth(year: number, month1Based: number): number {
  return new Date(Date.UTC(year, month1Based, 0)).getUTCDate();
}

export function getElapsedParts(
  sinceIso: string,
  nowMs: number,
): ElapsedParts | null {
  const startDate = parseIstDate(sinceIso);
  if (!startDate) return null;

  const diffMs = nowMs - startDate.getTime();
  if (diffMs < 0) {
    return {
      years: 0,
      months: 0,
      days: 0,
      totalDays: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isFuture: true,
    };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const totalDays = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const startCal = getIstCalendarParts(startDate.getTime());
  const nowCal = getIstCalendarParts(nowMs);

  let years = nowCal.year - startCal.year;
  let months = nowCal.month - startCal.month;
  let days = nowCal.day - startCal.day;

  if (days < 0) {
    const prevMonth = nowCal.month === 1 ? 12 : nowCal.month - 1;
    const prevMonthYear = nowCal.month === 1 ? nowCal.year - 1 : nowCal.year;
    days += daysInMonth(prevMonthYear, prevMonth);
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  if (years < 0) {
    years = 0;
    months = 0;
    days = 0;
  }

  return {
    years,
    months,
    days,
    totalDays,
    hours,
    minutes,
    seconds,
    isFuture: false,
  };
}
