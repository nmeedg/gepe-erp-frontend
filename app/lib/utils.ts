import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function logFormData(formdata: FormData) {
  for (const [key, value] of formdata.entries()) {
    if (value instanceof Blob) {
      console.log(
        `${key}: [Blob] name=${value.name || "unnamed"}, type=${value.type}, size=${value.size} bytes`
      );
    } else {
      console.log(`${key}: ${value}`);
    }
  }
}