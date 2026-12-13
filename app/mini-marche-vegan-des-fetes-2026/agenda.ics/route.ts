import { icsResponse } from "@/lib/calendar";
import { miniMarcheDesFetes as event } from "@/lib/events";

export const dynamic = "force-static";

/** The event as a calendar file, for Apple Calendar, Outlook and other agenda apps. */
export const GET = () => icsResponse(event);
