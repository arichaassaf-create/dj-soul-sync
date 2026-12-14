import type { ReactElement } from "react";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import WeddingForm from "./pages/WeddingForm";
import WeddingDJ from "./pages/WeddingDJ";
import Reviews from "./pages/Reviews";
import Privacy from "./pages/Privacy";
import Accessibility from "./pages/Accessibility";
import Workshop from "./pages/Workshop";
import WorkshopGuide from "./pages/WorkshopGuide";
import WorkshopLanding from "./pages/WorkshopLanding";
import WhatsAppRedirect from "./pages/WhatsAppRedirect";
import GiftSuccess from "./pages/GiftSuccess";
import IsraelisAbroad from "./pages/IsraelisAbroad";
import EnIndex from "./pages/en/EnIndex";
import ChuppahSongs from "./pages/ChuppahSongs";
import CorporateEvents from "./pages/CorporateEvents";
import SmallEvents from "./pages/SmallEvents";
import WeddingDjCenter from "./pages/WeddingDjCenter";
import DjHerzliyaSharon from "./pages/DjHerzliyaSharon";
import EnChuppahSongs from "./pages/en/EnChuppahSongs";
import EnCorporateEvents from "./pages/en/EnCorporateEvents";
import EnLosAngeles from "./pages/en/EnLosAngeles";
import EnUsCouples from "./pages/en/EnUsCouples";
import EnServices from "./pages/en/EnServices";
import EnBlog from "./pages/en/EnBlog";
import EnBlogPost from "./pages/en/EnBlogPost";
import EnWeddingForm from "./pages/en/EnWeddingForm";
import EnIsraelWedding from "./pages/en/EnIsraelWedding";
import EnUsWedding from "./pages/en/EnUsWedding";
import EnReviews from "./pages/en/EnReviews";
import { blogPosts } from "./data/blogPosts";
import { blogPostsEn } from "./data/blogPostsEn";

export interface AppRoute {
  path: string;
  element: ReactElement;
  /** Include in sitemap.xml. Pages with noindex must be false. */
  sitemap: boolean;
  priority?: number;
}

// Single source of truth: used by the router, the build-time prerenderer and sitemap.xml.
// A new page must be added here, otherwise it is not prerendered and AI crawlers will not see it.
export const routes: AppRoute[] = [
  { path: "/", element: <Index />, sitemap: true, priority: 1.0 },
  { path: "/wedding-dj", element: <WeddingDJ />, sitemap: true, priority: 0.9 },
  { path: "/wedding-dj-center", element: <WeddingDjCenter />, sitemap: true, priority: 0.9 },
  { path: "/reviews", element: <Reviews />, sitemap: true, priority: 0.8 },
  { path: "/chuppah-songs", element: <ChuppahSongs />, sitemap: true, priority: 0.8 },
  { path: "/corporate-events", element: <CorporateEvents />, sitemap: true, priority: 0.7 },
  { path: "/small-events", element: <SmallEvents />, sitemap: true, priority: 0.7 },
  { path: "/dj-herzliya-sharon", element: <DjHerzliyaSharon />, sitemap: true, priority: 0.7 },
  { path: "/en/chuppah-songs", element: <EnChuppahSongs />, sitemap: true, priority: 0.7 },
  { path: "/en/corporate-event-dj", element: <EnCorporateEvents />, sitemap: true, priority: 0.7 },
  { path: "/en/israeli-dj-los-angeles", element: <EnLosAngeles />, sitemap: true, priority: 0.7 },
  { path: "/israelis-abroad", element: <IsraelisAbroad />, sitemap: true, priority: 0.7 },
  { path: "/en", element: <EnIndex />, sitemap: true, priority: 0.9 },
  { path: "/en/us-couples", element: <EnUsCouples />, sitemap: true, priority: 0.8 },
  { path: "/en/services", element: <EnServices />, sitemap: true, priority: 0.7 },
  { path: "/en/wedding-form", element: <EnWeddingForm />, sitemap: true, priority: 0.6 },
  { path: "/en/blog", element: <EnBlog />, sitemap: true, priority: 0.6 },
  { path: "/en/destination-wedding-dj-israel", element: <EnIsraelWedding />, sitemap: true, priority: 0.9 },
  { path: "/en/israeli-wedding-dj-usa", element: <EnUsWedding />, sitemap: true, priority: 0.8 },
  { path: "/en/reviews", element: <EnReviews />, sitemap: true, priority: 0.7 },
  { path: "/about", element: <About />, sitemap: true, priority: 0.8 },
  { path: "/services", element: <Services />, sitemap: true, priority: 0.8 },
  { path: "/contact", element: <Contact />, sitemap: true, priority: 0.8 },
  { path: "/wedding-form", element: <WeddingForm />, sitemap: true, priority: 0.6 },
  { path: "/blog", element: <Blog />, sitemap: true, priority: 0.6 },
  { path: "/workshop", element: <Workshop />, sitemap: true, priority: 0.5 },
  { path: "/learn-to-dj", element: <WorkshopLanding />, sitemap: true, priority: 0.5 },
  { path: "/workshop-guide", element: <WorkshopGuide />, sitemap: true, priority: 0.4 },
  { path: "/privacy", element: <Privacy />, sitemap: false },
  { path: "/accessibility", element: <Accessibility />, sitemap: false },
  { path: "/whatsapp-redirect", element: <WhatsAppRedirect />, sitemap: false },
  { path: "/gift-success", element: <GiftSuccess />, sitemap: false },
];

export const blogRoute = { path: "/blog/:slug", element: <BlogPost /> };
export const enBlogRoute = { path: "/en/blog/:slug", element: <EnBlogPost /> };

/** Every concrete URL to prerender, including each blog post. */
export function allPaths() {
  return [
    ...routes.map((r) => r.path),
    ...blogPosts.map((p) => `/blog/${p.slug}`),
    ...blogPostsEn.map((p) => `/en/blog/${p.slug}`),
  ];
}

export function sitemapEntries() {
  return [
    ...routes.filter((r) => r.sitemap).map((r) => ({ path: r.path, priority: r.priority ?? 0.5, lastmod: undefined as string | undefined })),
    ...blogPosts.map((p) => ({ path: `/blog/${p.slug}`, priority: 0.6, lastmod: p.date })),
    ...blogPostsEn.map((p) => ({ path: `/en/blog/${p.slug}`, priority: 0.5, lastmod: p.date })),
  ];
}
