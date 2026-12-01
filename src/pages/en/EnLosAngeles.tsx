import { Link } from "react-router-dom";
import { ContentPage } from "@/components/ContentPage";
import { translatedReview } from "@/data/enContent";
import { ids } from "@/lib/site";

const UPDATED = "2026-12-01";

export default function EnLosAngeles() {
  return (
    <ContentPage
      lang="en"
      path="/en/israeli-dj-los-angeles"
      seoTitle="Israeli DJ in Los Angeles for Weddings & Events | DJ Assaf Aricha"
      description="Looking for an Israeli DJ in Los Angeles? DJ Assaf Aricha flies in from Israel for weddings and events, plans the music with you in English over Zoom and brings real Israeli and Mizrahi sets."
      breadcrumbs={[
        { name: "English", path: "/en" },
        { name: "Wedding in the US", path: "/en/israeli-wedding-dj-usa" },
        { name: "Los Angeles", path: "/en/israeli-dj-los-angeles" },
      ]}
      h1={<>An <span className="text-gradient-gold">Israeli DJ</span> for Your Wedding in Los Angeles</>}
      headline="An Israeli DJ for your wedding or event in Los Angeles"
      updated={UPDATED}
      intro={[
        "Los Angeles has one of the largest Israeli communities in the US, and many weddings there have a big Israeli side of the family. If you want the dance floor to feel like a wedding in Israel, with the Israeli and Mizrahi hits played the way they are played back home, I fly in from Israel for weddings and events in LA.",
      ]}
      sections={[
        {
          id: "why",
          title: "Why bring a DJ from Israel to LA",
          paragraphs: [
            "Knowing the songs isn't enough. An Israeli wedding DJ knows which Israeli and Mizrahi hits get the whole family on the floor, in what order, and when to switch to the American songs your friends grew up on. Reading both crowds and bringing them together is the job.",
          ],
        },
        {
          id: "how",
          title: "How it works",
          bullets: [
            "Send your date, venue and city. I confirm availability and send a personal quote that includes travel.",
            "Intro call and a full music meeting on Zoom. The 10-hour time difference is part of my routine.",
            "The technical setup is coordinated in advance with you and your venue or AV provider in LA.",
            "I arrive ahead of the event and run the music from the first song to the last.",
          ],
        },
        {
          id: "more",
          title: "Weddings elsewhere in the US",
          paragraphs: [
            <>
              The same applies to New York, New Jersey, Miami and anywhere else in the US. Read more on{" "}
              <Link to="/en/israeli-wedding-dj-usa" className="text-primary hover:underline">bringing an Israeli wedding DJ to the US</Link>,
              or, if you're thinking of getting married in Israel instead, on{" "}
              <Link to="/en/destination-wedding-dj-israel" className="text-primary hover:underline">planning a wedding in Israel from abroad</Link>.
            </>,
          ],
        },
      ]}
      reviewsEn={[translatedReview("hgafla"), translatedReview("lital")]}
      faq={[
        {
          q: "Do you really fly to Los Angeles for events?",
          a: "Yes. I DJ weddings and events in the US for couples who want an Israeli DJ. Availability depends on the date, so it's best to reach out early.",
        },
        {
          q: "Do you bring your own equipment to LA?",
          a: "The sound setup is coordinated in advance with you and your venue or a local AV provider, so everything is in place and tested before the first song.",
        },
        {
          q: "Can you play American music too?",
          a: "Of course. The night is built around your program and your guests: American, international and Israeli music, mixed by who is on the dance floor.",
        },
      ]}
      schema={[
        {
          "@type": "Service",
          name: "Israeli DJ in Los Angeles",
          serviceType: "Wedding and event DJ",
          provider: { "@id": ids.business },
          areaServed: { "@type": "City", name: "Los Angeles" },
          availableLanguage: ["English", "Hebrew"],
        },
      ]}
      ctaTitle="Getting married in LA?"
      ctaText="Send me your date and venue, and I'll get back to you with availability and a quote that includes travel."
    />
  );
}
