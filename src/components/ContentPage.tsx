import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { EnLayout, EN_WHATSAPP } from "@/components/EnLayout";
import { SEO, type Breadcrumb } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { ReviewCard } from "@/components/ReviewCard";
import { EnReviewCard } from "@/components/EnBlocks";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { faqSchema, type FaqItem } from "@/data/faq";
import type { Review } from "@/data/reviews";
import type { TranslatedReview } from "@/data/enContent";
import { SITE_URL, ids, ENTITY, WHATSAPP_URL } from "@/lib/site";

export interface ContentSection {
  id: string;
  title: string;
  paragraphs?: ReactNode[];
  bullets?: ReactNode[];
  /** Free content rendered after the paragraphs, e.g. song lists. */
  extra?: ReactNode;
}

interface ContentPageProps {
  lang: "he" | "en";
  path: string;
  seoTitle: string;
  description: string;
  breadcrumbs: Breadcrumb[];
  alternates?: { hrefLang: string; path: string }[];
  h1: ReactNode;
  headline: string;
  intro: ReactNode[];
  updated: string;
  sections: ContentSection[];
  faq: FaqItem[];
  reviews?: Review[];
  reviewsEn?: TranslatedReview[];
  ctaTitle: string;
  ctaText: string;
  /** Extra schema nodes (Service, ItemList...). */
  schema?: Record<string, unknown>[];
}

const T = {
  he: { home: "בית", inPage: "בעמוד הזה", faq: "שאלות נפוצות", reviews: "מה זוגות כתבו", by: "נכתב על ידי", author: "אסף אריכא", updated: "עודכן", ctaForm: "בדיקת זמינות לתאריך שלכם" },
  en: { home: "Home", inPage: "On this page", faq: "Frequently asked questions", reviews: "What couples wrote", by: "Written by", author: "Assaf Aricha", updated: "Updated", ctaForm: "Check availability on WhatsApp" },
};

export function ContentPage(p: ContentPageProps) {
  const t = T[p.lang];
  const isEn = p.lang === "en";
  const Shell = isEn ? EnLayout : Layout;
  const url = `${SITE_URL}${p.path}`;
  const article = {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: p.headline,
    author: { "@id": ids.person },
    publisher: { "@id": ids.business },
    dateModified: p.updated,
    inLanguage: isEn ? "en-US" : "he-IL",
    image: ENTITY.image,
    mainEntityOfPage: { "@id": `${url}#webpage` },
  };
  const homePath = isEn ? "/en" : "/";
  const updatedLabel = new Date(p.updated).toLocaleDateString(isEn ? "en-US" : "he-IL", { year: "numeric", month: "long" });

  return (
    <Shell>
      <SEO
        lang={p.lang}
        title={p.seoTitle}
        description={p.description}
        canonicalUrl={p.path}
        modifiedTime={p.updated}
        breadcrumbs={p.breadcrumbs}
        alternates={p.alternates}
        schema={[article, ...(p.schema ?? []), ...(p.faq.length ? [faqSchema(p.faq)] : [])]}
      />

      <section className="pt-32 pb-10 md:pt-40">
        <div className="container-custom max-w-4xl">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <li><Link to={homePath} className="hover:text-primary">{t.home}</Link></li>
              {p.breadcrumbs.filter((b) => b.path !== "/en").map((b, i, arr) => (
                <li key={b.path} className="flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  {i === arr.length - 1 ? (
                    <span className="text-primary">{b.name}</span>
                  ) : (
                    <Link to={b.path} className="hover:text-primary">{b.name}</Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6 leading-tight">{p.h1}</h1>
          <div className="space-y-4 text-xl text-muted-foreground leading-relaxed mb-8">
            {p.intro.map((x, i) => <p key={i}>{x}</p>)}
          </div>
          <p className="text-sm text-muted-foreground border-t border-border/40 pt-4">
            {t.by}{" "}
            <Link to={isEn ? "/en" : "/about"} className="text-primary hover:underline">{t.author}</Link>.{" "}
            {t.updated}: <time dateTime={p.updated}>{updatedLabel}</time>
          </p>
        </div>
      </section>

      {p.sections.length > 2 && (
        <nav aria-label={t.inPage} className="pb-10">
          <div className="container-custom max-w-4xl">
            <div className="bg-card rounded-2xl border border-border/50 p-6">
              <p className="font-heading font-bold mb-3">{t.inPage}</p>
              <ol className="grid sm:grid-cols-2 gap-2 text-sm">
                {p.sections.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-muted-foreground hover:text-primary">{i + 1}. {s.title}</a>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </nav>
      )}

      <article className="pb-16">
        <div className="container-custom max-w-4xl space-y-16">
          {p.sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-28">
              <h2 id={`${s.id}-h`} className="text-3xl md:text-4xl font-heading font-bold mb-4">{s.title}</h2>
              {s.paragraphs && (
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  {s.paragraphs.map((x, i) => <p key={i}>{x}</p>)}
                </div>
              )}
              {s.bullets && (
                <ul className="space-y-3 mt-6">
                  {s.bullets.map((b, i) => (
                    <li key={i} className="flex gap-3 text-muted-foreground">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {s.extra && <div className="mt-8">{s.extra}</div>}
            </section>
          ))}

          {(p.reviews?.length || p.reviewsEn?.length) ? (
            <section aria-labelledby="page-reviews">
              <h2 id="page-reviews" className="text-3xl md:text-4xl font-heading font-bold mb-8">{t.reviews}</h2>
              <div className="grid md:grid-cols-2 gap-5">
                {p.reviews?.map((r) => <ReviewCard key={r.id} review={r} />)}
                {p.reviewsEn?.map((r) => <EnReviewCard key={r.id} review={r} />)}
              </div>
            </section>
          ) : null}

          {p.faq.length > 0 && (
            <section aria-labelledby="page-faq">
              <h2 id="page-faq" className="text-3xl md:text-4xl font-heading font-bold mb-8">{t.faq}</h2>
              <Accordion type="multiple" className="space-y-3">
                {p.faq.map((f, i) => (
                  <AccordionItem
                    key={f.q}
                    value={`faq-${i}`}
                    className="bg-card border border-border/40 rounded-xl px-6 data-[state=open]:border-primary/30"
                  >
                    <AccordionTrigger className={`${isEn ? "text-left" : "text-right"} font-medium hover:text-primary hover:no-underline py-5 text-base`}>
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent forceMount className="text-muted-foreground leading-relaxed pb-5 group-data-[state=closed]:hidden">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          )}
        </div>
      </article>

      <section className="section-padding bg-card border-t border-border/40">
        <div className="container-custom max-w-2xl text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">{p.ctaTitle}</h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">{p.ctaText}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {isEn ? (
              <Button variant="hero" size="lg" asChild>
                <a href={EN_WHATSAPP} target="_blank" rel="noopener noreferrer">{t.ctaForm}</a>
              </Button>
            ) : (
              <>
                <Button variant="hero" size="lg" asChild>
                  <Link to="/contact">{t.ctaForm}</Link>
                </Button>
                <Button variant="whatsapp" size="lg" asChild>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-5 w-5" /> WhatsApp
                  </a>
                </Button>
              </>
            )}
          </div>
        </div>
      </section>
    </Shell>
  );
}

/** Three-column song lists (Hebrew or English headings). */
export function SongColumns({ cols }: { cols: { title: string; songs: { title: string; artist: string }[] }[] }) {
  return (
    <div className="grid md:grid-cols-3 gap-5">
      {cols.map((c) => (
        <div key={c.title} className="bg-card rounded-2xl p-6 border border-border/40">
          <h3 className="font-heading font-bold text-lg mb-4 text-primary">{c.title}</h3>
          <ol className="space-y-2 text-sm list-decimal ps-5">
            {c.songs.map((s) => (
              <li key={`${s.title}-${s.artist}`}>
                <span className="text-foreground">{s.title}</span>
                <span className="text-muted-foreground"> · {s.artist}</span>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
