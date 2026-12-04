import type { ReactElement } from "react";
import type { MDXComponents } from "mdx/types";

export const contentFragments: ReadonlyMap<string, ReactElement<{ components?: MDXComponents }>>;
