import type { MDXComponents } from "mdx/types";

function isExternal(href?: string) {
  return Boolean(href && (href.startsWith("http://") || href.startsWith("https://")));
}

export const articleMdxComponents: MDXComponents = {
  a: ({ href, children, ...props }) => (
    <a
      href={href}
      {...(isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
    </a>
  ),
};