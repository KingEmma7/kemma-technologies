"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { EDITIONS } from "@/lib/editions";
import styles from "./EditionSwitcher.module.css";

export function EditionSwitcher() {
  const pathname = usePathname();
  const links = [...EDITIONS, { href: "/editions", name: "All editions" }];

  return (
    <nav className={styles.switcher} aria-label="Site editions">
      {links.map(({ href, name }) => (
        <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
          {name}
        </Link>
      ))}
    </nav>
  );
}
