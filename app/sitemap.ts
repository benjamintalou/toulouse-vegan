import type { MetadataRoute } from "next";
import { events, getPastEvents, isPast, pastEventsHref } from "@/lib/events";
import { absoluteUrl } from "@/lib/site";

// Follows the pages: an event's priority drops once it is over.
export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: absoluteUrl("/"),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...events.map((event) => ({
      url: absoluteUrl(event.href),
      changeFrequency: isPast(event, now) ? ("yearly" as const) : ("weekly" as const),
      priority: isPast(event, now) ? 0.4 : 0.8,
      ...(event.poster ? { images: [absoluteUrl(event.poster.image.src)] } : {}),
    })),
    ...(getPastEvents(now).length > 0
      ? [
          {
            url: absoluteUrl(pastEventsHref),
            changeFrequency: "monthly" as const,
            priority: 0.5,
          },
        ]
      : []),
  ];
}
