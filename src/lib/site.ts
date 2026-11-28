/** Fixed business facts shared by every page. */
export const APP_URL = "https://app.ayashablooms.com";
export const CATALOG_URL = `${APP_URL}/catalog`;
export const STUDIO_URL = `${APP_URL}/catalog/builder`;
export const SITE_URL = "https://ayashablooms.com";

export const WHATSAPP_DISPLAY = "016-921 4427";
export const WHATSAPP_NUMBER = "60169214427";
export const INSTAGRAM_HANDLE = "ayasha.blooms";
export const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
