import Link from "next/link";
import { DEFAULT_EDITION_ID, getEdition } from "@/lib/editions";
import { ClassicEdition } from "./ClassicEdition";
import { ClassicFooter } from "./ClassicFooter";
import { Navigation } from "./Navigation";
import { Hero, SelectedWork, Capabilities, Studio, ContactBand } from "./Sections";
import styles from "./classic.module.css";

export default function ClassicHome() {
  const classic = getEdition("classic");
  return (
    <ClassicEdition>
      {classic.status === "archive" && (
        <nav className={styles.archive} aria-label="Edition archive">
          <div className={styles.wrap}>
            <span>Archive · Edition {classic.number} ({classic.name})</span>
            <Link href="/">{getEdition(DEFAULT_EDITION_ID).name}</Link>
            <Link href="/editions">All editions</Link>
          </div>
        </nav>
      )}
      <Navigation />
      <main id="main">
        <Hero />
        <SelectedWork />
        <Capabilities />
        <Studio />
        <ContactBand />
      </main>
      <ClassicFooter />
    </ClassicEdition>
  );
}
