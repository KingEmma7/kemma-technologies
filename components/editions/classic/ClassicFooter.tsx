import Link from "next/link";
import { SITE } from "@/lib/site";
import { EditionSwitcher } from "@/components/site/EditionSwitcher";
import { Brand } from "./Brand";
import styles from "./classic.module.css";

export function ClassicFooter() {
  return (
    <footer className={`${styles.footer} ${styles.wrap}`}>
      <Brand />
      <p>© {new Date().getFullYear()} Kemma Technologies</p>
      <div>
        <a href={`mailto:${SITE.email}`}>Email</a>
        <Link href="/demos">Demos</Link>
        <Link href="/pricing">Quotes</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/contact">Contact</Link>
        <a href="#top">Back to top</a>
      </div>
      <EditionSwitcher />
    </footer>
  );
}
