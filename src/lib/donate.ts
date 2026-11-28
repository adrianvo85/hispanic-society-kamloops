import settings from "../content/site/settings.json";
import { pagePath, type Lang } from "./paths";

/**
 * Single place for the Society's Zeffy donation page.
 * Set `zeffyDonateUrl` in src/content/site/settings.json.
 *
 * Nav, hero, sticky, and other site CTAs go to the on-site donate page
 * (`donateHref`) so visitors see why and what a gift supports first.
 * Only the primary "Donate now" button on that page opens Zeffy.
 */
export const ZEFFY_URL = String(settings.zeffyDonateUrl || "").trim();

export function donateHref(lang: Lang): string {
  return pagePath(lang, "donate");
}

export function zeffyDonateHref(fallback?: string): string {
  if (ZEFFY_URL) return ZEFFY_URL;
  return fallback ?? "";
}

export function zeffyDonateRel(): string | undefined {
  return ZEFFY_URL ? "noopener noreferrer" : undefined;
}

export function zeffyDonateTarget(): "_blank" | undefined {
  return ZEFFY_URL ? "_blank" : undefined;
}
