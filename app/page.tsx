import type { ComponentType } from "react";
import { DEFAULT_EDITION_ID, type EditionId } from "@/lib/editions";
import { absoluteUrl } from "@/lib/seo";

export const metadata = { alternates: { canonical: absoluteUrl("/") } };

const homepages = {
  showcase: () => import("@/components/editions/showcase/ShowcaseHome"),
  classic: () => import("@/components/editions/classic/ClassicHome"),
} satisfies Record<EditionId, () => Promise<{ default: ComponentType }>>;

export default async function HomePage() {
  const { default: Home } = await homepages[DEFAULT_EDITION_ID]();
  return <Home />;
}
