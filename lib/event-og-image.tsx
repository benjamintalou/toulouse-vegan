import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { formatDay, formatHours, isPast, type VeganEvent } from "@/lib/events";

export const eventOgSize = { width: 1200, height: 630 };

export const eventOgAlt = (event: VeganEvent) =>
  `${event.title} – ${formatDay(event)}, ${event.place}`;

const font = (file: string) =>
  readFile(join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans", file));

/**
 * Landscape share card. The poster alone is portrait, so social networks and
 * messaging apps would crop the date and place out of it.
 */
export async function eventOgImage(event: VeganEvent, now = new Date()) {
  const [bold, regular, poster] = await Promise.all([
    font("Geist-Bold.ttf"),
    font("Geist-Regular.ttf"),
    event.poster ? readFile(join(process.cwd(), "public", event.poster.file)) : null,
  ]);
  const past = isPast(event, now);
  const day = formatDay(event);
  const posterHeight = 550;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 56,
          padding: "40px 56px",
          background: "#244532",
          color: "#f6f6ea",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", flex: 1, minWidth: 0, flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 26, fontWeight: 700, color: "#ecd28a", letterSpacing: 3 }}>
            {past ? "ÉVÉNEMENT PASSÉ · TOULOUSE" : "ÉVÉNEMENT · TOULOUSE"}
          </div>
          <div
            style={{
              fontSize: poster ? 60 : 76,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: -1.5,
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            {event.title}
          </div>
          <div style={{ fontSize: poster ? 34 : 40, lineHeight: 1.3, display: "flex", flexDirection: "column" }}>
            <div>{`${day[0].toUpperCase()}${day.slice(1)} · ${formatHours(event)}`}</div>
            <div>{event.place}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 8 }}>
            {event.isFree && !past ? (
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: "#244532",
                  background: "#ecd28a",
                  borderRadius: 12,
                  padding: "8px 20px",
                }}
              >
                Entrée gratuite
              </div>
            ) : null}
            <div style={{ fontSize: 26, opacity: 0.85 }}>toulouse-vegan.fr</div>
          </div>
        </div>
        {event.poster && poster ? (
          <img
            src={`data:image/jpeg;base64,${poster.toString("base64")}`}
            width={Math.round(
              (posterHeight * event.poster.image.width) / event.poster.image.height,
            )}
            height={posterHeight}
            alt=""
            style={{ borderRadius: 16, flexShrink: 0 }}
          />
        ) : null}
      </div>
    ),
    {
      ...eventOgSize,
      fonts: [
        { name: "Geist", data: bold, weight: 700, style: "normal" },
        { name: "Geist", data: regular, weight: 400, style: "normal" },
      ],
    },
  );
}
