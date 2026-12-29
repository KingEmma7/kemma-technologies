"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { getEdition } from "@/lib/editions";
import { GooeyFab } from "./GooeyFab";
import { CardReflection } from "./CardReflection";

export function SiteChrome({ children, navigation, footer }: {
  children: ReactNode;
  navigation: ReactNode;
  footer: ReactNode;
}) {
  const pathname = usePathname();
  if (pathname === "/brief" || pathname.startsWith("/brief/") || pathname === "/b" || pathname.startsWith("/b/")) {
    return <div id="main">{children}</div>;
  }
  if (pathname === getEdition("classic").href) {
    return children;
  }
  return (
    <>
      {navigation}
      <main id="main">{children}</main>
      {footer}
      <CardReflection />
      <GooeyFab key={pathname} />
    </>
  );
}
