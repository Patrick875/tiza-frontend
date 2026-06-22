import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateFilterKey(entityName: string, pageName: string) {
  return `${entityName}_${pageName}`;
}

export function isValidJSON(val: string) {
  if (typeof val !== "string") return false;
  try {
    JSON.parse(val);
    return true;
  } catch {
    return false;
  }
}

export function getInitials(val: string): string {
  if (typeof val !== "string") return "";
  const split = val.split(" ");
  return split.length > 1
    ? `${split[0][0]}${split[1][0]}`.toUpperCase()
    : `${split[0][0]}`.toLocaleUpperCase();
}
