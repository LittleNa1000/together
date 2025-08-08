import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generatePhoneNumber(): string {
  const digits = Array.from({ length: 9 }, () =>
    Math.floor(Math.random() * 10),
  ).join("");

  const areaCode = digits.slice(0, 2);
  const firstPart = digits.slice(2, 5);
  const secondPart = digits.slice(5, 9);

  return `0${areaCode}-${firstPart}-${secondPart}`;
}

export async function getCoords(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(resolve, reject);
    } else {
      reject(new Error("Geolocation is not supported"));
    }
  });
}

export const formatDateTime = (date: Date) => {
  return date.toLocaleString("th-TH", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};
