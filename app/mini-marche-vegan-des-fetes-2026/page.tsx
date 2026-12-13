import type { Metadata } from "next";
import { EventPage } from "@/components/event-page";
import { eventMetadata } from "@/lib/event-seo";
import { miniMarcheDesFetes as event } from "@/lib/events";

// Re-render hourly so the page turns into an archive on its own once the event is over.
export const revalidate = 3600;

export const generateMetadata = (): Metadata => eventMetadata(event);

export default function MiniMarcheDesFetesPage() {
  return <EventPage event={event} />;
}
