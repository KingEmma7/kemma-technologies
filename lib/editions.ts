export type EditionId = "showcase" | "classic";
export type EditionStatus = "default" | "archive";

export interface EditionMeta {
  id: EditionId;
  number: string;
  name: string;
  status: EditionStatus;
  href: string;
  summary: string;
  aesthetic: string;
  highlights: readonly string[];
}

export const DEFAULT_EDITION_ID: EditionId = "showcase";

const editions = {
  showcase: {
    number: "02",
    name: "Showcase",
    aesthetic: "Dark glass",
    summary:
      "Inspired by Libraries.dev, Showcase pairs liquid-metal lettering with a 3D thinking orb made of moving particles.",
    highlights: [
      "A glowing border traces the quote card.",
      "Case studies appear through a mosaic of pixels.",
      "The quick dock expands like liquid, and soft-body avatars follow your cursor.",
    ],
  },
  classic: {
    number: "01",
    name: "Classic",
    aesthetic: "Powder-blue editorial",
    summary:
      "Classic sets Instrument Sans on a powder-blue page. Drag the three translucent discs to turn the 3D sculpture.",
    highlights: [
      "Choose Powder, Golden Paper or Electric Editorial.",
      "Switch between light and dark in any palette.",
      "Each case study sits on its own tinted stage.",
    ],
  },
} satisfies Record<EditionId, Omit<EditionMeta, "id" | "status" | "href">>;

// The homepage, archive and switcher all follow the same promotion decision.
export function getEdition(id: EditionId): EditionMeta {
  const live = id === DEFAULT_EDITION_ID;
  return {
    id,
    ...editions[id],
    status: live ? "default" : "archive",
    href: live ? "/" : `/editions/${id}`,
  };
}

export const EDITIONS: readonly EditionMeta[] = (Object.keys(editions) as EditionId[]).map(getEdition);
