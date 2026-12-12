import { SITE } from "../data/site";
import { track } from "./analytics";

export function waLink(message = "Hello Wild Heaven Safari, I would like to ask about a stay in Bardiya.") {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
export function openWhatsApp(message, source = "unknown") {
  track("whatsapp_click", { source });
  window.open(waLink(message), "_blank", "noopener");
}
