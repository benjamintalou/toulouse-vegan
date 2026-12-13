import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ExternalLink,
  History,
  MapPin,
  ShoppingBasket,
  Ticket,
  TrainFront,
} from "lucide-react";
import { Emphasis } from "@/components/emphasis";
import { EventActions } from "@/components/event-actions";
import { venue } from "@/lib/calendar";
import { eventBreadcrumbJsonLd, eventJsonLd, mapUrl } from "@/lib/event-seo";
import {
  formatDay,
  formatDeadline,
  formatHours,
  getUpcomingEvents,
  isPast,
  pastEventsHref,
  type VeganEvent,
} from "@/lib/events";
import { JsonLd } from "@/lib/json-ld";
import { withUtmSource } from "@/lib/site";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const newTab = { target: "_blank", rel: "noopener noreferrer" };
const newTabHint = <span className="sr-only"> (s’ouvre dans un nouvel onglet)</span>;

/** Ordering ahead: the page's main call to action until orders close. */
function Preorder({
  preorder,
  now,
}: {
  preorder: NonNullable<VeganEvent["preorder"]>;
  now: Date;
}) {
  const closed = preorder.closesAt ? preorder.closesAt <= now : false;

  return (
    <section
      aria-labelledby="preorder-title"
      className="rounded-xl bg-event p-5 text-event-foreground shadow-card sm:p-6"
    >
      <h2 id="preorder-title" className="font-display flex items-center gap-2.5 text-2xl">
        <ShoppingBasket className="size-6 shrink-0 text-event-accent" aria-hidden="true" />
        {preorder.title}
      </h2>
      {closed ? (
        <p className="mt-3 text-pretty">
          Les commandes en ligne sont closes. Rendez-vous sur place le jour du marché !
        </p>
      ) : (
        <>
          <p className="mt-3 text-pretty">
            <Emphasis text={preorder.text} />
          </p>
          {preorder.closesAt ? (
            <p className="mt-3 rounded-lg bg-event-foreground/10 px-3 py-2 font-semibold">
              Commandes jusqu’au{" "}
              <time dateTime={preorder.closesAt.toISOString()}>
                {formatDeadline(preorder.closesAt)} à minuit
              </time>
            </p>
          ) : null}
          <ul className="mt-5 flex flex-col gap-4">
            {preorder.links.map(({ label, href, note }, index) => (
              <li key={href}>
                <a
                  href={withUtmSource(href)}
                  {...newTab}
                  className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg px-5 text-center font-bold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-event-accent ${
                    index === 0
                      ? "bg-accent text-accent-foreground hover:bg-accent/80"
                      : "border-2 border-event-accent text-event-foreground hover:bg-event-foreground/10"
                  }`}
                >
                  {label}
                  <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
                  {newTabHint}
                </a>
                {note ? <p className="mt-1.5 text-sm text-pretty opacity-90">{note}</p> : null}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

export function EventPage({ event }: { event: VeganEvent }) {
  const now = new Date();
  const past = isPast(event, now);
  const hasUpcoming = getUpcomingEvents(now).length > 0;
  const back = past
    ? { href: pastEventsHref, label: "Tous les événements passés" }
    : { href: "/", label: "Retour à l’accueil" };
  const aside = event.poster ? (
    <Image
      src={event.poster.image}
      alt={event.poster.alt}
      placeholder="blur"
      preload
      sizes="(min-width: 1024px) 400px, (min-width: 768px) 320px, 384px"
      className="mx-auto h-auto w-full max-w-sm rounded-lg shadow-lg md:sticky md:top-24"
    />
  ) : event.preorder && !past ? (
    <div className="md:sticky md:top-24">
      <Preorder preorder={event.preorder} now={now} />
    </div>
  ) : null;

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:py-12">
      <JsonLd data={eventJsonLd(event, now)} />
      <JsonLd data={eventBreadcrumbJsonLd(event, now)} />
      <Link
        href={back.href}
        className={`inline-flex min-h-11 items-center gap-2 rounded-md font-semibold text-primary hover:underline ${focusRing}`}
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        {back.label}
      </Link>

      {/* Same header pattern as the home page sections: small label, display title. */}
      <header className="mt-4">
        {past ? (
          <p className="inline-flex items-center gap-2 rounded-full bg-foreground px-3 py-1 text-sm font-bold tracking-wider text-background uppercase">
            <History className="size-4 shrink-0" aria-hidden="true" />
            Événement passé
          </p>
        ) : (
          <p className="flex items-center gap-2 text-sm font-bold tracking-wider text-primary uppercase">
            <span aria-hidden="true" className="size-2.5 rounded-full bg-accent" />
            Événement
          </p>
        )}
        <h1 className="font-display mt-1.5 text-3xl text-balance sm:text-4xl lg:text-5xl">
          {event.title}
        </h1>
      </header>

      {past ? (
        <div className="mt-6 flex flex-col gap-3 rounded-xl border-2 border-dashed border-foreground/25 bg-foreground/5 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <p className="text-pretty sm:text-lg">
            <strong>Cet événement est terminé.</strong> Il s’est tenu le{" "}
            <time dateTime={event.startsAt.toISOString()}>{formatDay(event)}</time>.
          </p>
          <Link
            href={hasUpcoming ? "/#evenements" : "/"}
            className={`inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-lg bg-primary px-4 font-bold text-primary-foreground transition-colors duration-200 hover:bg-primary/90 sm:self-auto ${focusRing}`}
          >
            {hasUpcoming ? "Voir les événements à venir" : "Découvrir Toulouse vegan"}
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      ) : null}

      <div
        className={
          aside
            ? "mt-6 grid items-start gap-8 md:grid-cols-[1fr_minmax(0,320px)] lg:grid-cols-[1fr_minmax(0,400px)] lg:gap-10"
            : "mt-6 max-w-3xl"
        }
      >
        <div className="rounded-xl bg-card p-5 shadow-card sm:p-6">
          <ul className="mb-5 flex flex-col gap-2 border-b border-foreground/10 pb-5 font-semibold">
            <li className="flex items-start gap-2">
              <CalendarDays className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <time dateTime={event.startsAt.toISOString()} className="first-letter:uppercase">
                {formatDay(event)} · {formatHours(event)}
              </time>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <address className="not-italic">
                {venue(event)}
                {past ? null : (
                  <>
                    {" · "}
                    <a
                      href={mapUrl(event)}
                      {...newTab}
                      className={`rounded-sm text-primary underline underline-offset-4 hover:no-underline ${focusRing}`}
                    >
                      Itinéraire
                      {newTabHint}
                    </a>
                  </>
                )}
              </address>
            </li>
            {event.access ? (
              <li className="flex items-start gap-2">
                <TrainFront className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                {event.access}
              </li>
            ) : null}
            {event.isFree ? (
              <li className="flex items-start gap-2">
                <Ticket className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                Entrée gratuite
              </li>
            ) : null}
          </ul>
          <p className="text-pretty sm:text-lg">
            <Emphasis text={event.intro} className="font-bold text-primary" />
          </p>
          {event.highlights.length > 0 ? (
            <>
              <h2 className="font-display mt-5 text-xl">
                {past ? "Au programme de cette édition" : "Au programme"}
              </h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-5">
                {event.highlights.map((item, index) => (
                  <li
                    key={item}
                    className={index === 0 ? "font-semibold text-primary" : undefined}
                  >
                    <Emphasis text={item} />
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          {/* The invitation to come no longer applies once the event is over. */}
          {event.outro && !past ? (
            <p className="mt-6 text-pretty">
              <Emphasis text={event.outro} className="font-bold text-primary" />
            </p>
          ) : null}
          {event.slogan ? (
            <p className="mt-4 text-lg font-bold text-balance text-primary">{event.slogan}</p>
          ) : null}

          <div className="mt-6 border-t border-foreground/10 pt-4">
            <EventActions event={event} past={past} />
            <p className="mt-3 text-sm text-muted-foreground">
              Organisé par {event.organizer.name}
              {event.organizerNote ? ` (${event.organizerNote})` : ""}
            </p>
          </div>
        </div>

        {aside}
      </div>
    </main>
  );
}
