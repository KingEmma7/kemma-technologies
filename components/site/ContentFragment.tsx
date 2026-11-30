import { contentFragments } from "@/lib/generated/content-fragments.mjs";

export function ContentFragment({ source }: { source: string }) {
  const fragment = contentFragments.get(source);
  if (!fragment) throw new Error("An authored content fragment is missing from the build.");
  return fragment;
}
