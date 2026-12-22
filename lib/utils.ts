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
