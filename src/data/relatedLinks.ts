// Contextual links from each blog post to the service pages it supports.
export interface RelatedLink {
  path: string;
  label: string;
}

const weddingHe: RelatedLink = { path: "/wedding-dj", label: "DJ לחתונה: איך אני עובד עם זוגות" };
const centerHe: RelatedLink = { path: "/wedding-dj-center", label: "תקליטן לחתונה במרכז" };
const songsHe: RelatedLink = { path: "/chuppah-songs", label: "שירי כניסה לחופה, שבירת כוס וסלואו: הרשימה המלאה" };
const formHe: RelatedLink = { path: "/wedding-form", label: "שאלון המוזיקה לחתונה" };

export const relatedHe: Record<string, RelatedLink[]> = {
  "5-tips-choosing-wedding-dj": [weddingHe, centerHe, { path: "/reviews", label: "ביקורות של זוגות" }],
  "perfect-wedding-playlist": [formHe, weddingHe, songsHe],
  "chuppah-music-guide": [songsHe, weddingHe, formHe],
  "music-mistakes-wedding": [weddingHe, centerHe, formHe],
};

const israelEn: RelatedLink = { path: "/en/destination-wedding-dj-israel", label: "Israeli wedding DJ for weddings in Israel" };
const usaEn: RelatedLink = { path: "/en/israeli-wedding-dj-usa", label: "Israeli wedding DJ in the USA" };
const laEn: RelatedLink = { path: "/en/israeli-dj-los-angeles", label: "Israeli and Jewish wedding DJ in Los Angeles" };
const songsEn: RelatedLink = { path: "/en/chuppah-songs", label: "Chuppah songs: the full list" };

export const relatedEn: Record<string, RelatedLink[]> = {
  "5-tips-choosing-wedding-dj": [israelEn, usaEn, { path: "/en/reviews", label: "Couple reviews" }],
  "perfect-wedding-playlist": [songsEn, usaEn, israelEn],
  "chuppah-music-guide": [songsEn, usaEn, laEn],
  "dj-center-sharon": [israelEn, songsEn, { path: "/en/reviews", label: "Couple reviews" }],
  "music-mistakes-wedding": [israelEn, usaEn, songsEn],
};
