import { ContentPage } from "@/components/ContentPage";
import { ids } from "@/lib/site";

const UPDATED = "2026-12-01";

export default function EnCorporateEvents() {
  return (
    <ContentPage
      lang="en"
      path="/en/corporate-event-dj"
      seoTitle="Corporate Event DJ in Israel | DJ Assaf Aricha"
      description="DJ services for corporate events in Israel: company parties, product launches, conferences and year-end events. Background music, sound for speeches and a dance floor when it's time."
      breadcrumbs={[
        { name: "English", path: "/en" },
        { name: "Services", path: "/en/services" },
        { name: "Corporate events", path: "/en/corporate-event-dj" },
      ]}
      alternates={[
        { hrefLang: "en", path: "/en/corporate-event-dj" },
        { hrefLang: "he", path: "/corporate-events" },
      ]}
      h1={<><span className="text-gradient-gold">Corporate Event DJ</span> in Israel</>}
      headline="Corporate event DJ in Israel"
      updated={UPDATED}
      intro={[
        "A corporate event is not a wedding. There are speeches, awards, management and employees of every age, and sometimes clients. The music has to start as elegant background that lets people talk, and at the right moment switch to a dance floor that gets them out of their seats.",
      ]}
      sections={[
        {
          id: "formats",
          title: "Common DJ formats for corporate events",
          paragraphs: [
            "Most company events in Israel use one of three formats, or a mix of them. The right one depends on the event, not on a fixed package.",
          ],
          bullets: [
            "Background music only: receptions, networking and dinners, at a volume that lets people talk",
            "Background plus program: sound for speeches, presentations and awards, with short musical transitions between speakers",
            "Full party: a year-end or company party that ends with a dance floor built for a mixed-age crowd",
          ],
        },
        {
          id: "events",
          title: "Events I play",
          bullets: [
            "Company parties and year-end events",
            "Product launches and client events",
            "Conferences and team-building evenings",
            "Employee appreciation events",
          ],
        },
        {
          id: "planning",
          title: "Planning with the organizers",
          paragraphs: [
            "Before the event I coordinate with whoever organizes it: the schedule, when the speeches happen, the character of the company, and any songs to play or avoid. On the day, the equipment is set up professionally and discreetly, so it doesn't take over the venue.",
          ],
        },
      ]}
      faq={[
        {
          q: "Can we have background music only, without dancing?",
          a: "Yes. Some events need background music only, others switch to a dance floor. We decide in advance based on the event, or keep it open and see how the crowd responds.",
        },
        {
          q: "Do you provide sound for speeches?",
          a: "Yes, microphone sound for speeches, toasts and awards, with music timed between speakers.",
        },
        {
          q: "How is a corporate event DJ priced?",
          a: "By the length of the event, the location and the equipment needed. Send the event details and you'll get a tailored quote.",
        },
      ]}
      schema={[
        {
          "@type": "Service",
          name: "Corporate event DJ",
          serviceType: "DJ for corporate events",
          provider: { "@id": ids.business },
          areaServed: { "@type": "Country", name: "Israel" },
          availableLanguage: ["English", "Hebrew"],
        },
      ]}
      ctaTitle="Planning a corporate event?"
      ctaText="Send me the date, the type of event and the number of guests, and I'll get back to you with availability and a quote."
    />
  );
}
