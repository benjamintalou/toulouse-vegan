import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, History, MapPin } from "lucide-react";
import {
  formatDay,
  formatHours,
  getPastEvents,
  getUpcomingEvents,
  pastEventsHref,
} from "@/lib/events";
import { JsonLd } from "@/lib/json-ld";
import { absoluteUrl, siteName } from "@/lib/site";

// Re-render hourly so an event joins the archive on its own once it is over.
export const revalidate = 3600;

const title = "Événements passés";
const description =
  "Les archives des événements véganes de Toulouse : marchés, rencontres et rendez-vous déjà passés, avec leur date, leur lieu et leur programme.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: pastEventsHref },
  openGraph: {
    title: `${title} | ${siteName}`,
    description,
    url: pastEventsHref,
    type: "website",
    locale: "fr_FR",
    siteName,
  },
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export default function PastEventsPage() {
  const now = new Date();
  const pastEvents = getPastEvents(now);
  const hasUpcoming = getUpcomingEvents(now).length > 0;

  const jsonLd = {
    "@context": "https://schema.org" as const,
    "@type": "CollectionPage",
    name: title,
    description,
    url: absoluteUrl(pastEventsHref),
    inLanguage: "fr-FR",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: pastEvents.map((event, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: event.title,
        url: absoluteUrl(event.href),
      })),
    },
  };

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:py-12">
      <JsonLd data={jsonLd} />
      <Link
        href="/"
        className={`inline-flex min-h-11 items-center gap-2 rounded-md font-semibold text-primary hover:underline ${focusRing}`}
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Retour à l’accueil
      </Link>

      <header className="mt-4">
        <p className="flex items-center gap-2 text-sm font-bold tracking-wider text-primary uppercase">
          <span aria-hidden="true" className="size-2.5 rounded-full bg-accent" />
          Archives
        </p>
        <h1 className="font-display mt-1.5 text-3xl text-balance sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-pretty text-muted-foreground">
          Ces événements sont terminés. Leurs pages restent en ligne pour garder une trace
          du programme.
        </p>
      </header>

      {pastEvents.length > 0 ? (
        <ul className="mt-8 grid gap-5 lg:grid-cols-2">
          {pastEvents.map((event) => (
            <li key={event.href}>
              {/* The whole card is the link: one large target, one stop for the keyboard. */}
              <Link
                href={event.href}
                className={`group flex h-full items-start gap-4 rounded-xl bg-card p-5 shadow-card transition-shadow duration-200 hover:shadow-lg ${focusRing}`}
              >
                {event.poster ? (
                  <Image
                    src={event.poster.image}
                    alt=""
                    placeholder="blur"
                    sizes="96px"
                    className="aspect-4/5 w-20 shrink-0 rounded-md object-cover sm:w-24"
                  />
                ) : (
                  <span className="grid aspect-4/5 w-20 shrink-0 place-items-center rounded-md bg-primary/10 text-primary sm:w-24">
                    <CalendarDays className="size-8" aria-hidden="true" />
                  </span>
                )}
                <div className="flex min-w-0 flex-col gap-2">
                  <p className="inline-flex items-center gap-1.5 self-start rounded-full bg-foreground/10 px-2.5 py-0.5 text-sm font-bold">
                    <History className="size-3.5 shrink-0" aria-hidden="true" />
                    Terminé
                  </p>
                  <h2 className="text-xl leading-snug font-bold text-balance group-hover:text-primary">
                    {event.title}
                  </h2>
                  <ul className="flex flex-col gap-1 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CalendarDays className="mt-1 size-4 shrink-0" aria-hidden="true" />
                      <time
                        dateTime={event.startsAt.toISOString()}
                        className="first-letter:uppercase"
                      >
                        {formatDay(event)} · {formatHours(event)}
                      </time>
                    </li>
                    <li className="flex items-start gap-2">
                      <MapPin className="mt-1 size-4 shrink-0" aria-hidden="true" />
                      {event.place}
                    </li>
                  </ul>
                  <span className="mt-1 inline-flex items-center gap-1.5 font-bold text-primary">
                    Revoir l’événement
                    <ArrowRight
                      className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-8 rounded-xl bg-card p-5 shadow-card">
          Aucun événement passé pour le moment.
        </p>
      )}

      <p className="mt-10">
        <Link
          href={hasUpcoming ? "/#evenements" : "/"}
          className={`inline-flex min-h-12 items-center gap-2 rounded-lg bg-primary px-6 text-lg font-bold text-primary-foreground transition-colors duration-200 hover:bg-primary/90 ${focusRing}`}
        >
          {hasUpcoming ? "Voir les événements à venir" : "Découvrir Toulouse vegan"}
          <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
        </Link>
      </p>
    </main>
  );
}
