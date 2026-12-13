import {
  formatDay,
  formatHours,
  getPastEvents,
  getUpcomingEvents,
  pastEventsHref,
  plainText,
  type VeganEvent,
} from "@/lib/events";
import { contactOrganization, groups } from "@/lib/links";
import { absoluteUrl, siteDescription, siteName } from "@/lib/site";

// Regenerate hourly so the events sections follow the home page.
export const revalidate = 3600;

const programme = (event: VeganEvent) =>
  event.highlights.length > 0
    ? ` Au programme : ${event.highlights.map((h) => h[0].toLowerCase() + h.slice(1)).join(" ; ")}.`
    : "";

/**
 * `/llms.txt` — a Markdown summary of the site for AI assistants, following
 * https://llmstxt.org. Built from the same data as the pages so it never drifts.
 */
export function GET() {
  const now = new Date();
  const eventLines = getUpcomingEvents(now).flatMap((event) => [
    `- [${event.title}](${absoluteUrl(event.href)}) : ${formatDay(event)}, ${formatHours(event)}, ${event.place}.${event.isFree ? " Entrée gratuite." : ""}`,
    `  ${plainText(event.intro + programme(event))}`,
  ]);
  const pastEventLines = getPastEvents(now).map(
    (event) =>
      `- [${event.title}](${absoluteUrl(event.href)}) : événement terminé, il s’est tenu le ${formatDay(event)}, ${event.place}.`,
  );

  const groupSections = groups.map((group) => {
    const lines = group.organizations.map((organization) => {
      const links = organization.links
        .map(({ href }) => `[${new URL(href).hostname.replace(/^www\./, "")}](${href})`)
        .join(", ");
      const address = organization.address ? ` Adresse : ${organization.address}.` : "";
      return `- ${organization.name} : ${organization.description}.${address} ${links}`;
    });
    return `## ${group.theme}\n\n${lines.join("\n")}`;
  });

  const body = [
    `# ${siteName}`,
    "",
    `> ${siteDescription}`,
    "",
    `Site : ${absoluteUrl("/")}`,
    "Langue : français. Zone couverte : Toulouse (Haute-Garonne, Occitanie, France) et ses alentours.",
    `${siteName} renvoie vers les restaurants, marchés, groupes et associations véganes de la région.`,
    "",
    "## Événements à venir",
    "",
    ...(eventLines.length ? eventLines : ["- Aucun événement annoncé pour le moment."]),
    "",
    ...(pastEventLines.length
      ? [`## [Événements passés](${absoluteUrl(pastEventsHref)})`, "", ...pastEventLines, ""]
      : []),
    ...groupSections.flatMap((section) => [section, ""]),
    "## Contact",
    "",
    `Pour une question, un lien à ajouter ou un événement à annoncer, écrire à ${contactOrganization.name} : ${contactOrganization.links.map(({ href }) => href).join(", ")}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
