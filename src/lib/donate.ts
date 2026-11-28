import settings from "../content/site/settings.json";
import { pagePath, type Lang } from "./paths";

/**
 * Single place for the Society's Zeffy donation page.
 * Set `zeffyDonateUrl` in src/content/site/settings.json.
 */
export const ZEFFY_URL = String(settings.zeffyDonateUrl || "").trim();

export function donateHref(lang: Lang, fallback?: string): string {
  if (ZEFFY_URL) return ZEFFY_URL;
  return fallback ?? pagePath(lang, "donate");
}

export function donateRel(): string | undefined {
  return ZEFFY_URL ? "noopener noreferrer" : undefined;
}

export function donateTarget(): "_blank" | undefined {
  return ZEFFY_URL ? "_blank" : undefined;
}
