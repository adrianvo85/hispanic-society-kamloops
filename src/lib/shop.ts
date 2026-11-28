import settings from "../content/site/settings.json";
import { pagePath, type Lang } from "./paths";

/**
 * Single place for the Society's official Zeffy shop.
 * Set `zeffyShopUrl` in src/content/site/settings.json.
 */
export const ZEFFY_SHOP_URL = String(settings.zeffyShopUrl || "").trim();

export function shopHref(lang: Lang, fallback?: string): string {
  if (ZEFFY_SHOP_URL) return ZEFFY_SHOP_URL;
  return fallback ?? pagePath(lang, "contact");
}

export function shopRel(): string | undefined {
  return ZEFFY_SHOP_URL ? "noopener noreferrer" : undefined;
}

export function shopTarget(): "_blank" | undefined {
  return ZEFFY_SHOP_URL ? "_blank" : undefined;
}
