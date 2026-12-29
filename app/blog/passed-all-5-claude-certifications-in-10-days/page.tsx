import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContentFragment } from "@/components/site/ContentFragment";
import { articleMdxComponents as baseArticleMdxComponents } from "@/components/editorial/ArticleMdx";
import type { MDXComponents } from "mdx/types";
import { standaloneArticles } from "@/lib/editorial";
import { ARTICLE_MD_BY_SLUG } from "@/lib/generated/content-manifest";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  jsonLdScript,
  pageMetadata,
} from "@/lib/seo";
import styles from "../article.module.css";

const post = standaloneArticles[0];
const slug = "passed-all-5-claude-certifications-in-10-days";

export const metadata: Metadata = {
  ...pageMetadata({
    title: post.title,
    description: post.description,
    path: post.href,
    image: post.image,
    type: "article",
  }),
  authors: [{ name: post.author }],
};

const headingId = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9 ]/g, "").trim().replace(/ +/g, "-");

const articleMdxComponents: MDXComponents = {
  ...baseArticleMdxComponents,
  Accent: ({ children }) => <span className="articleAccent">{children}</span>,
  PullQuote: ({ children }) => <blockquote className="articlePull">{children}</blockquote>,
};

export default async function ClaudeCertificationsArticle() {
  const source = ARTICLE_MD_BY_SLUG[slug];
  const body = source.trim().split(/\n\n/);
  const headings = body.filter((block) => block.startsWith("## ")).map((block) => block.slice(3));

  return (
    <article className={`wrap ${styles.article}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            articleJsonLd({
              title: post.title,
              description: post.description,
              path: post.href,
              image: post.image,
              authorName: post.author,
              datePublished: "2026-12-04",
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: "Claude certifications in 10 days", path: post.href },
            ]),
          ),
        }}
      />
      <header className={styles.header}>
        <nav className={styles.series} aria-label="Breadcrumb">
          <Link href="/blog">Blog</Link>
        </nav>
        <h1>{"headline" in post && post.headline ? post.headline : post.title}</h1>
        {"deck" in post && post.deck ? <p className={styles.dek}>{post.deck}</p> : null}
        <p className={styles.byline}>{post.author} · {post.published}</p>
      </header>
      <figure className={`glass-card ${styles.cover}`}>
        <Image
          src={post.image}
          alt={post.imageAlt}
          width={1600}
          height={900}
          preload
          unoptimized
        />
        <figcaption>Verified on Credly</figcaption>
      </figure>
      <div className={styles.layout}>
        <aside>
          <nav aria-label="Article contents" className={styles.contents}>
            <p>In this article</p>
            <ol>
              {headings.map((heading) => (
                <li key={heading}>
                  <a href={`#${headingId(heading)}`}>{heading}</a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
        <div className={styles.prose}>
          {body.map((block, index) => {
            if (block.startsWith("## ")) {
              return (
                <h2 key={index} id={headingId(block.slice(3))}>
                  {block.slice(3)}
                </h2>
              );
            }
            return (
              <ContentFragment key={index} source={block} components={articleMdxComponents} />
            );
          })}
          <Link className={styles.back} href="/blog">
            ← Back to the blog
          </Link>
        </div>
      </div>
    </article>
  );
}