import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { articles, openSourceSeries, standaloneArticles } from "@/lib/editorial";
import styles from "./editorial.module.css";
import Image from "next/image";

export const metadata=pageMetadata({title:"Blog",description:"Engineering decisions, practical lessons and evidence from the people building Kemma.",path:"/blog"});
export default function BlogPage(){
  const [featured, ...moreStandalone] = standaloneArticles;
  return <div className={styles.page}><div className={styles.crumb}><span>Blog</span></div><header className={styles.hero}><div><p className={styles.eyebrow}>From the people building Kemma</p><h1>Notes from<span>the work.</span></h1></div><p className={styles.intro}>Engineering decisions, practical lessons and the evidence behind the work — from Open Source Everyday and standalone notes by Emmanuel Tagbor.</p></header>{featured ? <Link className={styles.feature} href={featured.href}><Image src={featured.image} alt={featured.imageAlt} width={1600} height={900} unoptimized /><div><p className={styles.eyebrow}>Latest article · {featured.author}</p><h3>{featured.title}</h3><p>{featured.description}</p><p className={styles.record}>{featured.published}</p><span className={styles.read}>Read the article <ArrowUpRight aria-hidden="true" size={18}/></span></div></Link> : null}{moreStandalone.map((article) => <Link key={article.href} className={styles.feature} href={article.href}><Image src={article.image} alt={article.imageAlt} width={1600} height={900} unoptimized /><div><p className={styles.eyebrow}>{article.author}</p><h3>{article.title}</h3><p>{article.description}</p><p className={styles.record}>{article.published}</p><span className={styles.read}>Read the article <ArrowUpRight aria-hidden="true" size={18}/></span></div></Link>)}<Link className={styles.seriesCard} href={openSourceSeries.href}><div><p className={styles.eyebrow}>Explore the series / {articles.length} {articles.length === 1 ? "article" : "articles"}</p><h2>{openSourceSeries.title}</h2></div><div><p>{openSourceSeries.description}</p><span className={styles.read}>Explore Open Source Everyday <ArrowUpRight aria-hidden="true" size={18}/></span></div></Link></div>;
}
