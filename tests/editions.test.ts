import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { usePathname } from "next/navigation";
import { describe, expect, it, vi } from "vitest";
import ClassicHome from "@/components/editions/classic/ClassicHome";
import { EditionSwitcher } from "@/components/site/EditionSwitcher";
import { DEFAULT_EDITION_ID, EDITIONS, getEdition } from "@/lib/editions";

vi.mock("next/navigation", () => ({ usePathname: vi.fn() }));

describe("site editions", () => {
  it("gives the live edition the only root link and every archive its own URL", () => {
    const live = getEdition(DEFAULT_EDITION_ID);
    expect(EDITIONS.filter(({ status }) => status === "default")).toEqual([live]);
    expect(live.href).toBe("/");
    for (const edition of EDITIONS) {
      if (edition.status === "archive") expect(edition.href).toBe(`/editions/${edition.id}`);
    }
  });

  it.each([...EDITIONS, { name: "All editions", href: "/editions" }])(
    "marks only $name as current in the server-rendered switcher",
    ({ name, href }) => {
      vi.mocked(usePathname).mockReturnValue(href);
      const html = renderToStaticMarkup(createElement(EditionSwitcher));
      expect(html.match(/aria-current="page"/g)).toHaveLength(1);
      expect(html).toMatch(new RegExp(`<a [^>]*aria-current="page"[^>]*>${name}</a>`));
      for (const edition of EDITIONS) expect(html).toContain(`href="${edition.href}"`);
      expect(html).toContain('href="/editions"');
    },
  );

  it("renders Classic in powder with the sculpture fallback before hydration", () => {
    vi.mocked(usePathname).mockReturnValue(getEdition("classic").href);
    const html = renderToStaticMarkup(createElement(ClassicHome));
    expect(html).toContain('data-classic-palette="powder"');
    expect(html).toContain('data-classic-theme="light"');
    expect(html).toContain('aria-label="Three layered color lenses"');
    expect(html).toContain('aria-label="Site editions"');
    expect(html.match(/<main id="main">/g)).toHaveLength(1);
    expect(html.match(/<footer /g)).toHaveLength(1);
  });
});
