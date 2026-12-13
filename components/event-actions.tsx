import { CalendarPlus, Link2, Share2 } from "lucide-react";
import { Facebook } from "@/components/brand-icons";
import { CopyLinkButton } from "@/components/copy-link-button";
import { googleCalendarUrl, icsHref } from "@/lib/calendar";
import { formatDay, formatHours, type VeganEvent } from "@/lib/events";
import { absoluteUrl, withUtmSource } from "@/lib/site";

// Quiet text links: these are follow-ups to reading the programme, not the page's main content.
const linkClass =
  "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const iconClass = "size-4 shrink-0";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5">
      <h2 className="w-full text-sm font-bold text-muted-foreground lg:w-40">{label}</h2>
      {children}
    </div>
  );
}

const newTab = { target: "_blank", rel: "noopener noreferrer" };
const newTabHint = <span className="sr-only"> (s’ouvre dans un nouvel onglet)</span>;

/** « Ajouter à mon agenda », « Partager » and the Facebook event, shown under the event description. */
export function EventActions({ event, past = false }: { event: VeganEvent; past?: boolean }) {
  const url = absoluteUrl(event.href);
  const text = `${event.title} : ${formatDay(event)}, ${formatHours(event)}, ${event.place}.${event.isFree ? " Entrée gratuite !" : ""}`;

  return (
    <div className="flex flex-col gap-2 lg:gap-0">
      {/* Nothing to add to a calendar once the event is over. */}
      {past ? null : (
      <Row label="Ajouter à mon agenda">
        <a href={googleCalendarUrl(event)} {...newTab} className={linkClass}>
          <CalendarPlus className={iconClass} aria-hidden="true" />
          Google Agenda
          {newTabHint}
        </a>
        <a href={icsHref(event)} className={linkClass}>
          <CalendarPlus className={iconClass} aria-hidden="true" />
          Apple, Outlook
          <span className="sr-only"> et autres agendas (fichier .ics)</span>
        </a>
      </Row>
      )}
      <Row label={past ? "Partager la page" : "Partager l’événement"}>
        <CopyLinkButton
          url={url}
          label="Partager"
          copiedLabel="Lien copié !"
          share={{ title: event.title, text }}
          className={linkClass}
        >
          <Share2 className={iconClass} aria-hidden="true" />
        </CopyLinkButton>
        <CopyLinkButton
          url={url}
          label="Copier le lien"
          copiedLabel="Lien copié !"
          className={linkClass}
        >
          <Link2 className={iconClass} aria-hidden="true" />
        </CopyLinkButton>
      </Row>
      {event.facebookUrl && (
        <Row label={past ? "Revoir l’événement" : "Suivre l’événement"}>
          <a href={withUtmSource(event.facebookUrl)} {...newTab} className={linkClass}>
            <Facebook className={iconClass} aria-hidden="true" />
            Événement Facebook
            {newTabHint}
          </a>
        </Row>
      )}
    </div>
  );
}
