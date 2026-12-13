import { eventOgAlt, eventOgImage, eventOgSize } from "@/lib/event-og-image";
import { miniMarcheDesFetes as event } from "@/lib/events";

export const alt = eventOgAlt(event);
export const size = eventOgSize;
export const contentType = "image/png";
// Follows the page: the card is labelled « événement passé » once the event is over.
export const revalidate = 3600;

export default function Image() {
  return eventOgImage(event);
}
