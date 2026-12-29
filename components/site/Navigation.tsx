"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Brand } from "./Brand";
import { DistortionWaveButton } from "./DistortionWaveButton";

const links = [
  { href: "/work", label: "Work" },
  { href: "/demos", label: "Demos" },
  { href: "/pricing", label: "Quotes" },
  { href: "/services", label: "Capabilities" },
  { href: "/about", label: "Studio" },
  { href: "/blog", label: "Blog" },
];

export function Navigation() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const closeMenu = () => {
    if (menu.current) menu.current.open = false;
  };

  useEffect(() => {
    const element = menu.current;
    if (!element) return;
    const close = (e: Event) => {
      if (e.target instanceof Node && !element.contains(e.target)) element.open = false;
    };
    const key = (e: KeyboardEvent) => {
      if (element.open && e.key === "Escape") {
        element.open = false;
        element.querySelector("summary")?.focus();
      }
    };
    const desktop = matchMedia("(min-width: 961px)");
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    document.addEventListener("keydown", key);
    desktop.addEventListener("change", closeMenu);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
      document.removeEventListener("keydown", key);
      desktop.removeEventListener("change", closeMenu);
    };
  }, [pathname]);

  const navLinks = links.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      aria-current={pathname.startsWith(href) ? "page" : undefined}
      onClick={closeMenu}
    >
      {label}
    </Link>
  ));

  return (
    <header className="site-header wrap">
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation">{navLinks}</nav>
      <div className="header-actions">
        <DistortionWaveButton className="solid-button contact-link" href="/pricing">
          Request a quote <ArrowUpRight size={17} aria-hidden="true" />
        </DistortionWaveButton>
        <details className="mobile-menu" key={pathname} ref={menu}>
          <summary aria-label="Navigation menu"><span /><span /></summary>
          <nav aria-label="Mobile navigation">
            {navLinks}
            <Link href="/contact" onClick={closeMenu}>
              Contact <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
