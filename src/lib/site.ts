/** Fixed business facts shared by every page. */
export const SITE_URL = "https://ayashablooms.com";
/** Customer catalogue: served on this domain, proxied from the ops app (see middleware.ts). */
export const CATALOG_URL = "/catalog";

export const WHATSAPP_DISPLAY = "016-921 4427";
export const WHATSAPP_NUMBER = "60169214427";
export const INSTAGRAM_HANDLE = "ayasha.blooms";
export const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
