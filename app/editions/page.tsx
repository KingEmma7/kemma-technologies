import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { OrbStill } from "@/components/site/OrbStill";
import { PageIntro } from "@/components/site/PageIntro";
import { EDITIONS } from "@/lib/editions";
import { pageMetadata } from "@/lib/seo";
import styles from "./page.module.css";

export const metadata = pageMetadata({
  title: "Site editions",
  description: "Explore the Kemma Technologies homepage in its current and archived designs.",
  path: "/editions",
});

export default function EditionsPage() {
  return (
    <>
      <PageIntro
        label="Design archive"
        title="Site editions"
        description="Explore the current homepage or revisit an earlier design. Both lead to the same projects, demos and articles."
      />
      <section className={`wrap ${styles.editions}`} aria-label="All editions">
        {EDITIONS.map(({ id, number, name, href, status, aesthetic, summary, highlights }) => (
          <article className={`glass-card ${styles.card}`} key={id} aria-labelledby={id}>
            <div className={styles.cover} data-edition={id}>
              <h2 id={id}>
                <span className={styles.number}>Edition {number}</span>{" "}
                <span className={id === "showcase" ? "liquid-metal" : undefined}>{name}</span>
              </h2>
              {id === "showcase" && <OrbStill className={styles.orb} />}
              {id === "classic" && (
                <div className={styles.lenses} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
              )}
            </div>
            <div className={styles.details}>
              <div className={styles.caption}>
                <p>{aesthetic}</p>
                <span className={styles.badge} data-status={status}>
                  {status === "default" ? "Live / Default" : "Archive"}
                </span>
              </div>
              <p>{summary}</p>
              <ul>
                {highlights.map((text) => <li key={text}>{text}</li>)}
              </ul>
              <Link className="glass-button" href={href}>
                Open {name} <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
