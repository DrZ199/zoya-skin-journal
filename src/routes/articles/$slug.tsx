import { Fragment, useEffect, useRef, type ReactElement, type ReactNode } from "react";
import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ChevronDown, ShieldAlert, ShieldCheck } from "lucide-react";
import { ArticleCard, AuthorLine, Eyebrow } from "@/components/editorial";
import { articles as archivedArticles, isComparisonRow, medicalNotice, type ArticleDecisionRow } from "@/data/editorial";

import { listArticles, readArticle } from "@/features/journal.functions";

export const Route = createFileRoute("/articles/$slug")({
  loader: async ({ params }) => {
    if (params.slug === "laser-hair-removal-brown-skin-pakistan") throw redirect({ to: "/articles/$slug", params: { slug: "laser-hair-removal-melanin-rich-skin-ndyag" }, statusCode: 301 });
    if (params.slug === "pcos-hormonal-hair-removal-laser-guide") throw redirect({ to: "/articles/$slug", params: { slug: "laser-hair-removal-pcos-hormonal-hair" }, statusCode: 301 });
    if (!params.slug || params.slug.length > 200) throw notFound();
    const [article, articles] = await Promise.all([
      readArticle({ data: params.slug }).catch(() =>
        archivedArticles.find((item) => item.slug === params.slug) ?? null,
      ),
      listArticles().catch(() => archivedArticles),
    ]);
    if (!article) throw notFound();
    return { article, articles };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData?.article.seoTitle ?? (loaderData?.article.primaryKeyword ? loaderData.article.title : `${loaderData?.article.title ?? "Article"} | Dr. Zoya Journal`) },
      {
        name: "description",
        content:
          loaderData?.article.excerpt ?? "Evidence-informed skin health and aesthetic medicine.",
      },
      { property: "og:title", content: loaderData?.article.title ?? "Dr. Zoya Journal" },
      {
        property: "og:description",
        content:
          loaderData?.article.excerpt ??
          "Thoughtful reading for a more informed relationship with your skin.",
      },
      { property: "og:type", content: "article" },
      ...(loaderData
        ? [
            ...(loaderData.article.image ? [
              { property: "og:image", content: new URL(loaderData.article.image, "https://www.drzoyaskinaesthetics.com").href },
              { property: "og:image:alt", content: loaderData.article.imageAlt ?? loaderData.article.title },
              ...(loaderData.article.imageWidth && loaderData.article.imageHeight ? [{ property: "og:image:width", content: String(loaderData.article.imageWidth) }, { property: "og:image:height", content: String(loaderData.article.imageHeight) }] : []),
            ] : []),
            { name: "robots", content: "max-image-preview:large" },
            { name: "author", content: loaderData.article.author ?? "Dr. Zoya Arshad" },
            { name: "twitter:title", content: loaderData.article.title },
            { name: "twitter:description", content: loaderData.article.excerpt },
            ...(loaderData.article.image ? [
              { name: "twitter:image", content: new URL(loaderData.article.image, "https://www.drzoyaskinaesthetics.com").href },
              { name: "twitter:image:alt", content: loaderData.article.imageAlt ?? loaderData.article.title },
            ] : []),
          ]
        : [{ name: "robots", content: "noindex" }]),
      { name: "twitter:card", content: loaderData?.article.image ? "summary_large_image" : "summary" },
    ],
    links: loaderData ? [{ rel: "canonical", href: `https://www.drzoyaskinaesthetics.com/articles/${loaderData.article.slug}` }] : [],
    scripts: loaderData ? [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "MedicalWebPage",
            name: loaderData.article.title,
            description: loaderData.article.excerpt,
            url: `https://www.drzoyaskinaesthetics.com/articles/${loaderData.article.slug}`,
            ...(loaderData.article.reviewedDate && Number.isFinite(Date.parse(loaderData.article.reviewedDate)) ? { dateModified: new Date(loaderData.article.reviewedDate).toISOString().slice(0, 10) } : {}),
            ...(Number.isFinite(Date.parse(loaderData.article.date)) ? { datePublished: new Date(loaderData.article.date).toISOString().slice(0, 10) } : {}),
            author: { "@type": "Person", name: loaderData.article.author ?? "Dr. Zoya Arshad", jobTitle: loaderData.article.authorCredentials, url: "https://www.drzoyaskinaesthetics.com/about" },
            ...(loaderData.article.reviewedDate ? { reviewedBy: { "@type": "Person", name: "Dr. Zoya Arshad", url: "https://www.drzoyaskinaesthetics.com/about" } } : {}),
            ...(loaderData.article.image ? { image: new URL(loaderData.article.image, "https://www.drzoyaskinaesthetics.com").href } : {}),
            ...(loaderData.article.primaryKeyword ? { about: { "@type": "Thing", name: loaderData.article.topic }, keywords: loaderData.article.primaryKeyword } : {})
          },
          { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.drzoyaskinaesthetics.com/" }, { "@type": "ListItem", position: 2, name: "Journal", item: "https://www.drzoyaskinaesthetics.com/articles" }, { "@type": "ListItem", position: 3, name: loaderData.article.title, item: `https://www.drzoyaskinaesthetics.com/articles/${loaderData.article.slug}` }] },
          ...(loaderData.article.faqs?.length ? [{
            "@type": "FAQPage",
            mainEntity: loaderData.article.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer }
            }))
          }] : [])
        ]
      })
    }] : [],
  }),
  component: ArticleDetail,
});

function EditorialFigure({ fig }: { fig: import("@/data/editorial").ArticleFigure }) {
  return <figure className="article-editorial-figure">
    <img src={fig.src} alt={fig.alt} width={fig.width} height={fig.height} loading="lazy" decoding="async" />
    <figcaption>{fig.caption}</figcaption>
  </figure>;
}

function parseFormatting(value: string, baseIndex: number): ReactNode[] {
  // Split on **bold** and *italic* and _italic_ tokens
  const tokenRegex = /(\*\*[^*\n]+\*\*|\*[^*\n]+\*|_[^_\n]+_)/g;
  return value.split(tokenRegex).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={`b-${baseIndex}-${index}`}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <em key={`i-${baseIndex}-${index}`}>{part.slice(1, -1)}</em>;
    }
    if (part.startsWith("_") && part.endsWith("_") && part.length > 2) {
      return <em key={`u-${baseIndex}-${index}`}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

function stripUnclosedLeadingMarkers(text: string) {
  return text.replace(/^\*{1,3}(?=[A-Z0-9])/, (marker) => (text.indexOf(marker, marker.length) === -1 ? "" : marker));
}

function articleText(text: string, destinations: ReadonlyMap<string, string>) {
  const sanitized = stripUnclosedLeadingMarkers(text);

  const links = /\[([^\]\n]+)\]\((https:\/\/[^\s)]+|\/(?:articles|conditions|treatments)\/[a-z0-9-]+|\/about(?:\/(?:qualifications|medical-review))?|\/consultation(?:\/process)?)\)/g;
  const parts: ReactNode[] = [];
  let start = 0;

  for (const match of sanitized.matchAll(links)) {
    const offset = match.index;
    const fullMatch = match[0];
    const label = match[1];
    const href = match[2];
    if (offset === undefined || fullMatch === undefined || label === undefined || href === undefined) continue;
    parts.push(...parseFormatting(sanitized.slice(start, offset), start));
    parts.push(<a key={offset} href={destinations.get(href) ?? href}>{label}</a>);
    start = offset + fullMatch.length;
  }
  parts.push(...parseFormatting(sanitized.slice(start), start));
  return parts;
}

function tableCells(line: string) {
  return line.trim().replace(/^\|/, "").replace(/(?<!\\)\|$/, "")
    .split(/(?<!\\)\|/).map((value) => value.trim().replace(/\\\|/g, "|"));
}

function articleParagraph(paragraph: string, destinations: ReadonlyMap<string, string>, label: string) {
  const lines = paragraph.trim().split(/\r?\n/);
  const blocks: ReactElement[] = [];
  let prose: string[] = [];
  function flushProse() {
    if (!prose.length) return;
    const runs: { kind: "ul" | "ol" | "p"; lines: string[] }[] = [];
    for (const line of prose) {
      const kind = line.startsWith("- ") || line.startsWith("* ") ? "ul" : /^\d+\. /.test(line) ? "ol" : "p";
      const last = runs[runs.length - 1];
      if (last && last.kind === kind) last.lines.push(line);
      else runs.push({ kind, lines: [line] });
    }
    for (const run of runs) {
      const key = blocks.length;
      if (run.kind === "ul") {
        blocks.push(<ul key={key}>{run.lines.map((line, i) => <li key={i}>{articleText(line.replace(/^[-*]\s+/, ""), destinations)}</li>)}</ul>);
      } else if (run.kind === "ol") {
        blocks.push(<ol key={key}>{run.lines.map((line, i) => <li key={i}>{articleText(line.replace(/^\d+\. /, ""), destinations)}</li>)}</ol>);
      } else {
        blocks.push(<p key={key}>{articleText(run.lines.join("\n"), destinations)}</p>);
      }
    }
    prose = [];
  }
  for (let i = 0; i < lines.length; i++) {
    const line = (lines[i] ?? "").trim();
    if (!line) { flushProse(); continue; }
    const header = tableCells(line);
    const separator = tableCells(lines[i + 1] ?? "");
    if (header.length < 2 || separator.length !== header.length || !separator.every((cell) => /^:?-{3,}:?$/.test(cell))) {
      prose.push(line);
      continue;
    }
    flushProse();
    i++;
    const rows: string[][] = [];
    while (i + 1 < lines.length) {
      const cells = tableCells(lines[i + 1] ?? "");
      if (cells.length < 2 || cells.length > header.length) break;
      rows.push(cells);
      i++;
    }
    blocks.push(
      <div key={blocks.length} className="journal-table-scroll" role="region" aria-label={label} tabIndex={0}>
        <table className="journal-table">
          <caption className="sr-only">{label}</caption>
          <thead><tr>{header.map((cell, index) => <th scope="col" key={index}>{articleText(cell, destinations)}</th>)}</tr></thead>
          <tbody>{rows.map((row, index) => <tr key={index}>{header.map((_, column) =>
            column === 0 ? <th scope="row" key={column}>{articleText(row[column] ?? "", destinations)}</th>
              : <td key={column}>{articleText(row[column] ?? "", destinations)}</td>
          )}</tr>)}</tbody>
        </table>
      </div>
    );
  }
  flushProse();
  return <Fragment key={paragraph}>{blocks}</Fragment>;
}

function ArticleDetail() {
  const { article, articles } = Route.useLoaderData();
  const articleRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => {
      const bounds = articleRef.current?.getBoundingClientRect();
      if (!bounds || !progressRef.current) return;
      const distance = Math.max(1, bounds.height - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -bounds.top / distance));
      progressRef.current.style.transform = `scaleX(${progress})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [article.slug]);
  const directory = article.guideDirectory;
  const publishedSlugs = new Set(articles.map((entry) => entry.slug));
  const destinations = new Map<string, string>(directory?.map(({ slug, section }) => {
    const path = `/articles/${slug}`;
    return [path, publishedSlugs.has(slug) ? path : `#${section}`] as const;
  }));
  for (const guide of article.relatedGuideLinks ?? []) {
    const path = `/articles/${guide.slug}`;
    const match = articles.find((entry) =>
      entry.slug !== article.slug && guide.terms.some((term) => (`-${entry.slug}-`).includes(`-${term}-`))
    );
    destinations.set(path, publishedSlugs.has(guide.slug) ? path : match ? `/articles/${match.slug}` : guide.fallback);
  }
  const referral = article.referralCard;
  const referralHref = referral && destinations.get(`/articles/${referral.slug}`);
  const decisionRowEntries = article.decisionRows ?? [];
  const comparisonRows = decisionRowEntries.filter(isComparisonRow);
  const standardRows = decisionRowEntries.filter(
    (row): row is ArticleDecisionRow => !isComparisonRow(row),
  );
  const directHeading = article.directAnswerHeading ?? (directory ? "Direct answer: What is laser hair removal and how does it work?" : undefined);
  const related = articles
    .filter((item) => item.slug !== article.slug && item.topic === article.topic)
    .slice(0, 2);
  const more = (
    related.length ? related : articles.filter((item) => item.slug !== article.slug)
  ).slice(0, 2);
  return (
    <article className="article-page v3-article" ref={articleRef}>
      <div className="v3-reading-progress" aria-hidden="true"><div ref={progressRef} /></div>
      <div className="article-topline">
        <Link to="/articles">
          <ArrowLeft aria-hidden="true" /> All stories
        </Link>
        <span>{article.category}</span>
      </div>
      <header className="article-header">
        <Eyebrow>
          {article.topic} <span aria-hidden="true">·</span> {article.readMinutes} min read
        </Eyebrow>
        <h1>{article.title}</h1>
        <p className="article-deck">{article.excerpt}</p>
        <div className="article-meta">
          <AuthorLine name={article.author} qualification={article.authorCredentials} />
          <span className="review-badge">
            {article.reviewedDate ? <ShieldCheck aria-hidden="true" /> : <ShieldAlert aria-hidden="true" />}{" "}
            {article.reviewedDate ? "Medically reviewed" : "Medical review required"}
          </span>
        </div>
        <p className="review-date">
          {article.reviewedDate
            ? `Reviewed ${article.reviewedDate}`
            : "Clinical review date unavailable."}
        </p>
      </header>
      {article.directAnswer ? <section className="v3-clinical-summary" aria-labelledby="introduction"><h2 id="introduction">{directHeading ?? "Clinical summary"}</h2><p className="article-direct-answer">{article.directAnswer}</p></section> : directHeading ? <h2 id="introduction">{directHeading}</h2> : null}
      {referral && referralHref && (
        <aside className="clinical-warning" aria-label={referral.title}>
          <strong>{referral.title}</strong>
          <p>{referral.message}</p>
          <a href={referralHref}>{referralHref.startsWith("/articles/") ? referral.label : referral.fallbackLabel}</a>
        </aside>
      )}
      {directory && (
        <nav className="key-takeaways" aria-label="Laser hair removal topics">
          <a href="#preparation">Pre-care</a>{" · "}
          <a href="#sessions">Sessions</a>{" · "}
          <a href="#phototype-safety">Safety</a>{" · "}
          <a href="#pcos">PCOS</a>
          <details>
            <summary>Explore the laser hair removal guide directory</summary>
            <ul>{directory.map(({ label, slug }) => {
              const href = destinations.get(`/articles/${slug}`);
              return <li key={slug}><a href={href}>{label}</a>{href?.startsWith("#") && " (in this guide)"}</li>;
            })}</ul>
          </details>
        </nav>
      )}
      {article.image ? (
      <figure className="article-hero-wrapper">
        <img className="article-hero-image" src={article.image} alt={article.imageAlt ?? article.title}
          width={article.imageWidth ?? 1200} height={article.imageHeight ?? 630}
          loading="eager" fetchPriority="high" />
      </figure>
      ) : null}
      {article.keyTakeaways?.length ? (
        <aside className="key-takeaways" aria-label="Key takeaways">
          <strong>Key takeaways</strong>
          <ul>
            {article.keyTakeaways.map((takeaway) => (
              <li key={takeaway}>{takeaway}</li>
            ))}
          </ul>
        </aside>
      ) : null}
      {decisionRowEntries.length ? (
        <section className="clinical-decision-table" aria-labelledby="decision-guide">
          <h2 id="decision-guide">Quick clinical decision guide</h2>
          {comparisonRows.length ? (
            <div className="journal-table-scroll" role="region" aria-label="Comparison of two treatment options" tabIndex={0}>
              <table className="journal-table">
                <thead><tr><th scope="col">Factor</th><th scope="col">Option A</th><th scope="col">Option B</th></tr></thead>
                <tbody>{comparisonRows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{articleText(row.label, destinations)}</th>
                    <td>{articleText(row.valueA, destinations)}</td>
                    <td>{articleText(row.valueB, destinations)}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          ) : null}
          {standardRows.length ? (
            <div className="journal-table-scroll" role="region" aria-labelledby="decision-guide" tabIndex={0}>
              <table className="journal-table">
                <thead><tr><th scope="col">Concern</th><th scope="col">Typical plan</th><th scope="col">Clinical note</th></tr></thead>
                <tbody>{standardRows.map((row) => (
                  <tr key={row.concern}>
                    <th scope="row">{articleText(row.concern, destinations)}</th>
                    <td>{articleText(row.typicalPlan, destinations)}</td>
                    <td>{articleText(row.clinicalNote ?? "", destinations)}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          ) : null}
        </section>
      ) : null}
      {article.clinicalWarning ? <aside className="clinical-warning"><strong>When to contact an aesthetic physician</strong><p>{article.clinicalWarning}</p></aside> : null}
      <aside className="medical-note">
        <strong>A note on medical information</strong>
        <p>{medicalNotice}</p>
      </aside>
      <div className="article-reading-layout">
        <aside className="contents-card">
          <strong>In this story</strong>
          <nav aria-label="Table of contents">
            {article.sections.map((section) => (
              <a href={`#${section.id}`} key={section.id}>
                {section.title}
              </a>
            ))}
            {article.faqs?.length ? <a href="#faqs">Frequently asked questions</a> : null}
            <a href="#references">References</a>
          </nav>
        </aside>
        <div className="article-body">
          {article.sections.map((section) => (
            <section id={section.id} key={section.id}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((p) => articleParagraph(p, destinations, section.title))}
              {section.subsections?.map((subsection) => (
                <section key={subsection.id} id={subsection.id}>
                  <h3>{subsection.title}</h3>
                  {subsection.paragraphs.map((p) => articleParagraph(p, destinations, subsection.title))}
                </section>
              ))}
              {article.figures?.filter((fig) => fig.placementSectionId === section.id).map((fig) => <EditorialFigure key={fig.src} fig={fig} />)}
              {section.quote && (
                <blockquote>
                  {section.quote}
                  <span>— Dr. Zoya Arshad</span>
                </blockquote>
              )}
            </section>
          ))}
          {article.figures?.filter((fig) => !fig.placementSectionId || !article.sections.some((section) => section.id === fig.placementSectionId)).map((fig) => <EditorialFigure key={fig.src} fig={fig} />)}
          {article.faqs?.length ? <section className="article-faqs" aria-labelledby="faqs"><h2 id="faqs">{article.faqHeading ?? (directory ? "Frequently asked questions about laser hair removal" : "Frequently asked questions")}</h2>{article.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</section> : null}
          <aside className="consultation-callout"><strong>Need a personalised skin analysis?</strong><p>{article.topic === "Laser Hair Reduction" ? "Laser hair removal suitability depends on your skin phototype, hair characteristics and medical history." : /barrier|prescription actives/i.test(article.topic + " " + article.category) ? "Barrier rehabilitation and active-ingredient tolerance depend on your skin condition, treatment history and individual sensitivity." : article.topic === "Chemical Peels" ? "Chemical peel depth and agent selection depend on your skin history, phototype and clinical goals." : "Treatment suitability depends on your skin, history and clinical goals."} <Link to="/consultation">Book a consultation with Dr. Zoya Arshad</Link>.</p></aside>
          {article.referencesHeading ? <h2>{article.referencesHeading}</h2> : directory && <h2>Evidence-based references and clinical disclaimers</h2>}
          {directory && <p>{medicalNotice}</p>}
          <details className="references-details" id="references">
            <summary>
              <span>Evidence & further reading</span>
              <ChevronDown aria-hidden="true" />
            </summary>
            <ol>
              {article.references.map((reference) => (
                <li key={reference}>{reference.includes("https://") ? <a href={reference.slice(reference.indexOf("https://"))} target="_blank" rel="noreferrer">{reference.slice(0, reference.indexOf("https://")).trim().replace(/—$/, "").trim()}</a> : reference}</li>
              ))}
            </ol>
          </details>
          <div className="article-signoff">
            <AuthorLine name={article.author} qualification={article.authorCredentials} />
          </div>
        </div>
      </div>
      <section className="related-reading">
        <div className="section-heading">
          <div>
            <Eyebrow>CONTINUE READING</Eyebrow>
            <h2>More to explore</h2>
          </div>
          <Link to="/articles" className="text-link">
            All journal stories <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="related-grid">
          {more.map((item) => (
            <ArticleCard key={item.slug} article={item} />
          ))}
        </div>
      </section>
    </article>
  );
}
