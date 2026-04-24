import { clsx, type ClassValue } from "clsx";
//import qs from "query-string";
import { twMerge } from "tailwind-merge";

/**
 * Merge class names (shadcn default)
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/*
 Format Date Time
  Ex: 2026-04-10 → 10 Apr 2026, 14:30
 */
export function formatDateTime(
  date: Date | string,
  locale: string = "pt-PT"
) {
  const d = new Date(date);

  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "short",
    weekday: "short",  // Ex: "Fri" (Friday)
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true, //use 12-hour format (true) or 24-hour format (false)
  }).format(d);
}

/* Format Amount (currency) Ex: 1200 → 1 200,00 € */
export function formatAmount(
  amount: number,
  currency: string = "EUR",
  locale: string = "pt-PT"
) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(amount);
}


export const parseStringfy = (value: any) => JSON.parse(JSON.stringify(value));
/* Parse String (safe) Remove espaços extra + normaliza texto 
export function parseString(value: string): string {
  return value
    .trim()
    .replace(/\s+/g, " ") // remove múltiplos espaços
    .toLowerCase();
} */

/* Remove Special CharactersEx: "Café@123!" → "Cafe123" */
export function removeSpecialCharacters(value: string): string {
  return value
    .normalize("NFD") // remove acentos
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9\s]/g, "");
}

interface UrlQueryParams {
  params: string;
  key: string;
  value: string;
}