// Regras de agenda. Datas são textos "AAAA-MM-DD" e horários "HH:MM", sempre
// no fuso de São Paulo, para não depender do relógio de quem acessa.

/** Brasília não tem horário de verão desde 2019. */
const UTC_OFFSET = "-03:00";
const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

export const SLOT_MINUTES = 45;
/** Até quantos dias à frente é possível reservar. */
export const BOOKING_WINDOW_DAYS = 60;

export const weekdayNames = [
  "Domingo",
  "Segunda",
  "Terça-Feira",
  "Quarta-Feira",
  "Quinta-Feira",
  "Sexta-Feira",
  "Sábado",
];

const pad = (value: number) => String(value).padStart(2, "0");

export function minutesToTime(minutes: number) {
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
}

export function dateInSaoPaulo(instant: Date) {
  return new Date(instant.getTime() - 3 * 60 * MINUTE)
    .toISOString()
    .slice(0, 10);
}

export function timeInSaoPaulo(instant: Date) {
  return new Date(instant.getTime() - 3 * 60 * MINUTE)
    .toISOString()
    .slice(11, 16);
}

export function toInstant(date: string, time: string) {
  return new Date(`${date}T${time}:00${UTC_OFFSET}`);
}

export function addDays(date: string, days: number) {
  return new Date(Date.parse(date) + days * DAY).toISOString().slice(0, 10);
}

/** 0 = domingo ... 6 = sábado */
export function weekdayOf(date: string) {
  return new Date(date).getUTCDay();
}

export function isValidDate(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(date);
  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === date
  );
}

export function isBookableDate(date: string, today: string) {
  return (
    isValidDate(date) &&
    date >= today &&
    date <= addDays(today, BOOKING_WINDOW_DAYS)
  );
}

/** Horários livres de um dia, tirando os que já passaram e os já reservados. */
export function availableTimes(input: {
  date: string;
  hours: { opensAt: number; closesAt: number } | null;
  booked: Date[];
  now: Date;
}) {
  const { date, hours, booked, now } = input;
  if (!hours) return [];
  const times: string[] = [];
  for (
    let start = hours.opensAt;
    start + SLOT_MINUTES <= hours.closesAt;
    start += SLOT_MINUTES
  ) {
    const time = minutesToTime(start);
    const instant = toInstant(date, time).getTime();
    const isTaken = booked.some(
      (other) => Math.abs(other.getTime() - instant) < SLOT_MINUTES * MINUTE,
    );
    if (instant > now.getTime() && !isTaken) times.push(time);
  }
  return times;
}

/** Semanas do mês (domingo a sábado), incluindo os dias vizinhos. */
export function monthDays(month: string) {
  const first = `${month}-01`;
  const start = addDays(first, -weekdayOf(first));
  const nextMonth = addMonths(month, 1);
  const last = addDays(`${nextMonth}-01`, -1);
  const total = Math.round((Date.parse(last) - Date.parse(start)) / DAY) + 1;
  return Array.from({ length: Math.ceil(total / 7) * 7 }, (_, i) =>
    addDays(start, i),
  );
}

export function addMonths(month: string, amount: number) {
  const [year, index] = month.split("-").map(Number);
  return new Date(Date.UTC(year, index - 1 + amount, 1))
    .toISOString()
    .slice(0, 7);
}
