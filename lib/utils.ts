import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Ex.: "Sexta, 2 de Fevereiro" */
export function formatToday(date: Date) {
  const parts = new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
    weekday: "long",
    day: "numeric",
    month: "long",
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  const capitalize = (text: string) =>
    text.charAt(0).toUpperCase() + text.slice(1);

  const weekday = get("weekday").replace("-feira", "");
  return `${capitalize(weekday)}, ${get("day")} de ${capitalize(get("month"))}`;
}

export function formatPrice(cents: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(cents / 100);
}

/** Ex.: 4.75 -> "4,8" */
export function formatRating(rating: number) {
  return rating.toFixed(1).replace(".", ",");
}

/** Recebe "AAAA-MM-DD". Ex.: "06 de Fevereiro" */
export function formatDay(date: string) {
  return `${date.slice(8)} de ${formatMonth(date)}`;
}

/** Recebe "AAAA-MM" ou "AAAA-MM-DD". Ex.: "Fevereiro" */
export function formatMonth(date: string) {
  const month = new Intl.DateTimeFormat("pt-BR", {
    timeZone: "UTC",
    month: "long",
  }).format(new Date(`${date.slice(0, 7)}-01`));
  return month.charAt(0).toUpperCase() + month.slice(1);
}
