import type { StaticImageData } from "next/image";
import afficheNoel from "@/public/affiche-noel.jpg";
import {
  contactOrganization,
  miniMarcheOrganization,
  type Organization,
} from "@/lib/links";

export type VeganEvent = {
  title: string;
  /** Short name for tight spots like the header button, e.g. « Marché de Noël ». */
  shortTitle: string;
  href: string;
  startsAt: Date;
  endsAt: Date;
  /** Human-readable venue, e.g. « Place Saint-Pierre, Toulouse ». */
  place: string;
  /** Structured venue for schema.org `Place`, the calendar and the map link. */
  location: {
    name: string;
    streetAddress?: string;
    postalCode: string;
    city: string;
  };
  /** How to get there, e.g. « Métro ligne B, arrêt Canal du Midi ». */
  access?: string;
  /** `file` is the image's name in `public/`, read by the share card. */
  poster?: { image: StaticImageData; file: string; alt: string };
  /** Only set when the organizer confirmed it: shown as « Entrée gratuite ». */
  isFree?: boolean;
  organizer: Organization;
  /** Shown in brackets after the organizer's name, e.g. « L214 ». */
  organizerNote?: string;
  /** What to expect, in one sentence, for search engines and link previews. */
  summary: string;
  /** One or two sentences shown above the programme. `**mots**` are emphasised. */
  intro: string;
  /** « Au programme » bullet points, with `**mots clés**` in bold; the first one is the headline, shown in colour. */
  highlights: string[];
  /** Closing invitation, hidden once the event is over. `**mots**` are emphasised. */
  outro?: string;
  /** Rallying line shown in bold under the closing paragraph. */
  slogan?: string;
  /** Ordering ahead of the event; hidden once the event is over. */
  preorder?: {
    title: string;
    /** `**mots**` are emphasised. */
    text: string;
    /** Last moment to order; the links give way to a notice after it. */
    closesAt?: Date;
    links: { label: string; href: string; note?: string }[];
  };
  /** The event's page on Facebook, without tracking parameters. */
  facebookUrl?: string;
};

export const marcheDeNoel: VeganEvent = {
  title: "Marché de Noël Éthique et Vegan de Toulouse 2026",
  shortTitle: "Marché de Noël",
  href: "/marche-de-noel-ethique-et-vegan-de-toulouse-2026",
  startsAt: new Date("2026-12-12T10:00:00+01:00"),
  endsAt: new Date("2026-12-12T18:00:00+01:00"),
  place: "Place Saint-Pierre, Toulouse",
  location: {
    name: "Place Saint-Pierre",
    postalCode: "31000",
    city: "Toulouse",
  },
  poster: {
    image: afficheNoel,
    file: "affiche-noel.jpg",
    alt: "Affiche du Marché de Noël Éthique et Vegan 2026",
  },
  isFree: true,
  organizer: contactOrganization,
  organizerNote: "L214",
  summary:
    "Entrée gratuite : cadeaux éthiques, restauration 100 % végane, artisanat, associations, animations.",
  intro:
    "Un moment festif, engagé, **100 % vegan**, placé sous le signe de la convivialité, pour préparer des fêtes plus respectueuses des animaux et de la planète.",
  highlights: [
    "Des cadeaux de Noël éthiques et responsables",
    "Des options de **restauration** 100 % véganes",
    "De l’**artisanat** et des créations",
    "Des **cosmétiques**, des **vêtements** et des **livres**",
    "Des **cours de cuisine**",
    "Des **stands associatifs** engagés pour la cause animale",
    "Des **animations** pour tous les âges",
  ],
  outro:
    "Venez découvrir **une sélection unique de produits véganes**, artisanaux et éthiques, et rencontrer les associations qui œuvrent pour les droits des animaux dans la région.",
  slogan: "Pour des fêtes respectueuses des animaux !",
  facebookUrl: "https://www.facebook.com/events/4076522995978302/",
};

export const miniMarcheDesFetes: VeganEvent = {
  title: "Mini Marché Vegan des fêtes 2026",
  shortTitle: "Mini Marché Vegan",
  href: "/mini-marche-vegan-des-fetes-2026",
  startsAt: new Date("2026-12-19T10:00:00+01:00"),
  endsAt: new Date("2026-12-19T14:00:00+01:00"),
  place: "Les Pavillons Sauvages, Toulouse",
  location: {
    name: "Les Pavillons Sauvages",
    streetAddress: "45 rue de Chaussas",
    postalCode: "31200",
    city: "Toulouse",
  },
  access: "Métro ligne B, arrêt Canal du Midi",
  organizer: miniMarcheOrganization,
  summary:
    "Le marché vegan des fêtes, avec précommande en ligne et retrait sur place, pour les 20 ans des Pavillons Sauvages.",
  intro:
    "Le Mini Marché Vegan des fêtes vous donne rendez-vous aux **Pavillons Sauvages**, qui fêtent cette année leurs **20 ans** !",
  highlights: [],
  outro:
    "Retrouvez les producteurs et productrices du Mini Marché Vegan, avec **beaucoup de produits à découvrir sur place** le jour du marché.",
  preorder: {
    title: "Commander pour les fêtes",
    text: "Réservez vos produits en ligne, puis retirez votre commande aux Pavillons Sauvages **le jour du marché, de 10h à 14h**.",
    closesAt: new Date("2026-12-17T23:59:59+01:00"),
    links: [
      {
        label: "Précommander sur la boutique",
        href: "https://marche-vegan-toulouse.com/boutique/index.php?id_category=12&controller=category",
        note: "Pour La Boucherie Végétale, sélectionnez l’option de livraison du 19 décembre.",
      },
      {
        label: "Commander chez Mi Ranchito",
        href: "https://docs.google.com/spreadsheets/d/1XlT3231IivKpw1SW_skBGqa4e_rxL4_ZSK3I5UD7_rE/edit?gid=0",
        note: "Les commandes pour les Pavillons Sauvages se font dans un fichier en ligne.",
      },
    ],
  },
};

/** Drops the `**` emphasis markers, for plain-text outputs (metadata, calendar…). */
export const plainText = (text: string) => text.replaceAll("**", "");

export const events: VeganEvent[] = [marcheDeNoel, miniMarcheDesFetes];

/** The archive page listing the events that are over. */
export const pastEventsHref = "/evenements-passes";

const timeZone = "Europe/Paris";

const dayFormat = new Intl.DateTimeFormat("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone,
});
const shortDayFormat = new Intl.DateTimeFormat("fr-FR", {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone,
});
const deadlineFormat = new Intl.DateTimeFormat("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone,
});
const hourFormat = new Intl.DateTimeFormat("fr-FR", {
  hour: "numeric",
  timeZone,
});

const hour = (date: Date) => hourFormat.format(date).replace(/\s/g, "");

/** « samedi 12 décembre 2026 » */
export const formatDay = (event: VeganEvent) =>
  dayFormat.format(event.startsAt);

/** « sam. 12 déc. » */
export const formatShortDay = (event: VeganEvent) =>
  shortDayFormat.format(event.startsAt);

/** « 10h–18h » */
export const formatHours = (event: VeganEvent) =>
  `${hour(event.startsAt)}–${hour(event.endsAt)}`;

/** « jeudi 17 décembre » — the last day to order. */
export const formatDeadline = (date: Date) => deadlineFormat.format(date);

export const isPast = (event: VeganEvent, now = new Date()) =>
  event.endsAt <= now;

/** Soonest first. */
export const getUpcomingEvents = (now = new Date()) =>
  events
    .filter((event) => !isPast(event, now))
    .sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime());

/** Most recent first. */
export const getPastEvents = (now = new Date()) =>
  events
    .filter((event) => isPast(event, now))
    .sort((a, b) => b.startsAt.getTime() - a.startsAt.getTime());
