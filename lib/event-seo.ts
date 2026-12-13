import type { Metadata } from "next";
import { venue } from "@/lib/calendar";
import {
  formatDay,
  formatHours,
  isPast,
  pastEventsHref,
  plainText,
  type VeganEvent,
} from "@/lib/events";
import { absoluteUrl, siteName } from "@/lib/site";

const capitalize = (text: string) => text[0].toUpperCase() + text.slice(1);

/** Title and description follow the event: announced while upcoming, reported once over. */
export const eventMetadata = (event: VeganEvent, now = new Date()): Metadata => {
  const past = isPast(event, now);
  const title = past ? `${event.title} – événement passé` : event.title;
  const description = past
    ? `Événement terminé : le ${event.title} s’est tenu le ${formatDay(event)}, ${formatHours(event)}, ${event.place}. Retrouvez les prochains événements véganes à Toulouse sur ${siteName}.`
    : `${capitalize(formatDay(event))}, ${formatHours(event)}, ${event.place}. ${event.summary}`;

  return {
    title,
    description,
    alternates: { canonical: event.href },
    openGraph: {
      title,
      description,
      url: event.href,
      type: "website",
      // A page's `openGraph` replaces the layout's, so the site-wide fields are repeated.
      locale: "fr_FR",
      siteName,
    },
  };
};

export const eventJsonLd = (event: VeganEvent, now = new Date()) => {
  const past = isPast(event, now);
  const programme = event.highlights
    .map((item) => item[0].toLowerCase() + item.slice(1))
    .join(" ; ");
  const description = plainText(
    [
      event.intro,
      programme ? `Au programme : ${programme}.` : "",
      event.outro,
      event.slogan,
    ]
      .filter(Boolean)
      .join(" "),
  );
  // Profile URLs without the `utm_source` tag the site adds to outgoing links.
  const organizerProfiles = event.organizer.links.map(({ href }) => {
    const url = new URL(href);
    return url.origin + url.pathname;
  });

  return {
    "@context": "https://schema.org" as const,
    "@type": "Event",
    name: event.title,
    description,
    url: absoluteUrl(event.href),
    ...(event.facebookUrl ? { sameAs: [event.facebookUrl] } : {}),
    ...(event.poster ? { image: [absoluteUrl(event.poster.image.src)] } : {}),
    startDate: event.startsAt.toISOString(),
    endDate: event.endsAt.toISOString(),
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    // Stays « scheduled » after the date: the status says it went ahead as planned.
    eventStatus: "https://schema.org/EventScheduled",
    inLanguage: "fr-FR",
    organizer: {
      "@type": "Organization",
      name: event.organizer.name,
      description: event.organizer.description,
      url: organizerProfiles[0],
      sameAs: organizerProfiles,
    },
    ...(event.isFree
      ? {
          isAccessibleForFree: true,
          // No offer to make once the event is over.
          ...(past
            ? {}
            : {
                offers: {
                  "@type": "Offer",
                  price: 0,
                  priceCurrency: "EUR",
                  availability: "https://schema.org/InStock",
                  url: absoluteUrl(event.href),
                },
              }),
        }
      : {}),
    location: {
      "@type": "Place",
      name: event.location.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: event.location.streetAddress ?? event.location.name,
        postalCode: event.location.postalCode,
        addressLocality: event.location.city,
        addressCountry: "FR",
      },
    },
  };
};

/** Past events sit under the archive page, upcoming ones under the home page. */
export const eventBreadcrumbJsonLd = (event: VeganEvent, now = new Date()) => {
  const trail = [
    { name: siteName, href: "/" },
    ...(isPast(event, now) ? [{ name: "Événements passés", href: pastEventsHref }] : []),
    { name: event.title, href: event.href },
  ];
  return {
    "@context": "https://schema.org" as const,
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ name, href }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: absoluteUrl(href),
    })),
  };
};

/** Opens the venue in Google Maps. */
export const mapUrl = (event: VeganEvent) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue(event))}`;
