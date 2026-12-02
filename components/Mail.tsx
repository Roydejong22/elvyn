import type { ReactNode } from "react";
import { ELVYN } from "@/lib/config";

/** mailto-link naar het adres uit lib/config.ts; zonder children toont hij het adres zelf. */
export function Mail({ children }: { children?: ReactNode }) {
  return <a href={`mailto:${ELVYN.email}`}>{children ?? ELVYN.email}</a>;
}
