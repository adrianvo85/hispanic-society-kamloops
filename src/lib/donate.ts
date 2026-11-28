import settings from "../content/site/settings.json";
import { pagePath, type Lang } from "./paths";

/**
 * Single place to set the Society's Zeffy donation page.
 * Keep this empty until the real Zeffy form URL arrives; then set
 * `zeffyDonateUrl` in src/content/site/settings.json (one-line change).
 */
export const ZEFFY_URL = String(settings.zeffyDonateUrl || "").trim();

export function donateHref(lang: Lang, fallback?: string): string {
  if (ZEFFY_URL) return ZEFFY_URL;
  return fallback ?? pagePath(lang, "donate");
}

export function donateRel(): string | undefined {
  return ZEFFY_URL ? "noopener" : undefined;
}
