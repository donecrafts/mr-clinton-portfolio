import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Build a safe public URL for nested files under /public */
export function encodeAssetPath(baseFolder: string, ...pathParts: string[]) {
  const segments = [baseFolder, ...pathParts.flatMap((p) => p.replace(/\\/g, "/").split("/"))];
  return `/${segments.map((s) => encodeURIComponent(s)).join("/")}`;
}
