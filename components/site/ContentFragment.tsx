import { cloneElement } from "react";
import type { MDXComponents } from "mdx/types";
import { contentFragments } from "@/lib/generated/content-fragments.mjs";

export function ContentFragment({ source, components }: { source: string; components?: MDXComponents }) {
  const fragment = contentFragments.get(source);
  if (!fragment) throw new Error("An authored content fragment is missing from the build.");
  return components ? cloneElement(fragment, { components }) : fragment;
}
