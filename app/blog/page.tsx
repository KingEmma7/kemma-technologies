import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { articles, openSourceSeries, standaloneArticles } from "@/lib/editorial";
import { pageMetadata } from "@/lib/seo";
import styles from "./editorial.module.css";

export const metadata = pageMetadata({
  title: "Blog",
  description: "Engineering decisions, practical lessons and evidence from the people building Kemma.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <div className={`wrap ${styles.page}`}>
      <div className={styles.crumb}>Blog</div>
      <header className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>From the people building Kemma</p>
          <h1>Notes from <span>the work.</span></h1>
        </div>
        <p className={styles.intro}>
          Engineering decisions, practical lessons and the evidence behind the work — from Open Source Everyday and standalone notes by Emmanuel Tagbor.
        </p>
      </header>
      {standaloneArticles.map((article, index) => (
        <Link key={article.href} className={`glass-card ${styles.feature}`} href={article.href}>
          <Image src={article.image} alt={article.imageAlt} width={1600} height={900} unoptimized />
          <div>
            <p className={styles.eyebrow}>{index === 0 && "Latest article · "}{article.author}</p>
            <h2>{article.headline || article.title}</h2>
            <p>{article.description}</p>
            <p className={styles.record}>{article.published}</p>
            <span className={styles.read}>Read the article <ArrowUpRight aria-hidden="true" size={18} /></span>
          </div>
        </Link>
      ))}
      <Link className={`glass-card ${styles.seriesCard}`} href={openSourceSeries.href}>
        <div>
          <p className={styles.eyebrow}>Explore the series / {articles.length} {articles.length === 1 ? "article" : "articles"}</p>
          <h2>{openSourceSeries.title}</h2>
        </div>
        <div>
          <p>{openSourceSeries.description}</p>
          <span className={styles.read}>Explore Open Source Everyday <ArrowUpRight aria-hidden="true" size={18} /></span>
        </div>
      </Link>
    </div>
  );
}
