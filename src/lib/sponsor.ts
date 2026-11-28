import settings from "../content/site/settings.json";
import { pagePath, type Lang } from "./paths";

/**
 * Single place for the Society's Zeffy sponsorship shop.
 * Set `zeffySponsorUrl` in src/content/site/settings.json.
 */
export const ZEFFY_SPONSOR_URL = String(settings.zeffySponsorUrl || "").trim();

export function sponsorHref(lang: Lang, fallback?: string): string {
  if (ZEFFY_SPONSOR_URL) return ZEFFY_SPONSOR_URL;
  return fallback ?? pagePath(lang, "sponsors");
}

export function sponsorRel(): string | undefined {
  return ZEFFY_SPONSOR_URL ? "noopener noreferrer" : undefined;
}

export function sponsorTarget(): "_blank" | undefined {
  return ZEFFY_SPONSOR_URL ? "_blank" : undefined;
}
