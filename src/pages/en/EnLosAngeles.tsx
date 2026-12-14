import { Link } from "react-router-dom";
import { ContentPage } from "@/components/ContentPage";
import { translatedReview } from "@/data/enContent";
import { ids } from "@/lib/site";

const UPDATED = "2026-12-13";

export default function EnLosAngeles() {
  return (
    <ContentPage
      lang="en"
      path="/en/israeli-dj-los-angeles"
      seoTitle="Israeli & Jewish Wedding DJ in Los Angeles | DJ Assaf Aricha"
      description="Israeli and Jewish wedding DJ for Los Angeles. Assaf Aricha flies in from Israel, plans the music with you on Zoom and runs the night from chuppah to hora."
      breadcrumbs={[
        { name: "English", path: "/en" },
        { name: "Wedding in the US", path: "/en/israeli-wedding-dj-usa" },
        { name: "Los Angeles", path: "/en/israeli-dj-los-angeles" },
      ]}
      h1={<><span className="text-gradient-gold">Israeli & Jewish Wedding DJ</span> in Los Angeles</>}
      headline="Israeli and Jewish wedding DJ in Los Angeles"
      updated={UPDATED}
      intro={[
        "Los Angeles has one of the largest Israeli communities in the US, and many weddings there have a big Israeli side of the family. If you want the dance floor to feel like a wedding in Israel, with the Israeli and Mizrahi hits played the way they are played back home, I can do that: I live in Israel and fly in for weddings and events in LA.",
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
          id: "moments",
          title: "The music at a Jewish wedding, moment by moment",
          extra: (
            <dl className="divide-y divide-border/40 border-y border-border/40">
              {[
                ["Cocktail hour", "Background music your guests can talk over, Israeli, international or a mix."],
                ["The chuppah", <>Your <Link to="/en/chuppah-songs" className="text-primary hover:underline">entrance songs</Link>, quiet during the blessings, and the song that comes in the second the glass breaks.</>],
                ["Grand entrance", "The song that brings you into the room as a married couple."],
                ["The hora", "The circles and the chairs. The set runs as long as the room wants it, and leads straight into the dancing."],
                ["First dance and toasts", "Placed wherever your program needs them, coordinated with your planner."],
                ["The dance floor", "Israeli, Mizrahi and American hits, changing with whoever is dancing."],
              ].map(([k, v], i) => (
                <div key={i} className="grid sm:grid-cols-[11rem_1fr] gap-1 sm:gap-6 py-4">
                  <dt className="font-heading font-bold text-primary">{k}</dt>
                  <dd className="text-muted-foreground leading-relaxed">{v}</dd>
                </div>
              ))}
            </dl>
          ),
        },
        {
          id: "local",
          title: "Should you book a local DJ instead?",
          paragraphs: [
            "Sometimes, yes. There are Israeli DJs who live in Los Angeles, and with a local DJ there are no flights to pay for. Flying someone in makes sense when a large part of your crowd is Israeli, when you want the sound of a wedding in Israel, or when you are holding events in both countries and want the same DJ at both.",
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
          q: "What does it cost to bring a DJ from Israel to Los Angeles?",
          a: "Every quote is personal. It depends on the date, the length of the event, the equipment available at the venue and the travel. You get one quote that already includes travel.",
        },
        {
          q: "Can you play American music too?",
          a: "Of course. The night is built around your program and your guests: American, international and Israeli music, mixed by who is on the dance floor.",
        },
      ]}
      schema={[
        {
          "@type": "Service",
          name: "Israeli and Jewish wedding DJ in Los Angeles",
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
