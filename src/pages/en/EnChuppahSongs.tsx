import { Link } from "react-router-dom";
import { ContentPage, SongColumns } from "@/components/ContentPage";
import { translatedReview } from "@/data/enContent";
import { chuppahEntranceSongs, glassBreakingSongs, slowDanceSongs } from "@/data/weddingSongs";

const UPDATED = "2026-12-01";

// International songs first for an English-speaking audience.
const isLatin = (s: { title: string }) => /^[\x20-\x7E’]+$/.test(s.title);
const intlFirst = <T extends { title: string }>(list: T[]) => [...list.filter(isLatin), ...list.filter((s) => !isLatin(s))];

export default function EnChuppahSongs() {
  return (
    <ContentPage
      lang="en"
      path="/en/chuppah-songs"
      seoTitle="Chuppah Songs: Walking In, Breaking the Glass & First Dance"
      description="Popular chuppah songs for a Jewish wedding: songs to walk down the aisle to, songs for breaking the glass and first dance songs, with tips from Israeli wedding DJ Assaf Aricha."
      breadcrumbs={[
        { name: "English", path: "/en" },
        { name: "Chuppah songs", path: "/en/chuppah-songs" },
      ]}
      alternates={[
        { hrefLang: "en", path: "/en/chuppah-songs" },
        { hrefLang: "he", path: "/chuppah-songs" },
      ]}
      h1={<><span className="text-gradient-gold">Chuppah Songs</span>: Walking In, Breaking the Glass and the First Dance</>}
      headline="Chuppah songs: walking in, breaking the glass and the first dance"
      updated={UPDATED}
      intro={[
        "Three songs carry the chuppah: the one you walk in to, the one that plays the moment the glass breaks, and your first dance. These are the songs couples choose most for each moment at Jewish weddings, Israeli and international, plus how to choose between them.",
        <>
          Want to listen? In the <Link to="/en/wedding-form" className="text-primary hover:underline">wedding music questionnaire</Link>{" "}
          you can pick from every list and play each song on YouTube.
        </>,
      ]}
      sections={[
        {
          id: "lists",
          title: "The songs couples choose most",
          extra: (
            <SongColumns
              cols={[
                { title: "Walking to the chuppah", songs: intlFirst(chuppahEntranceSongs).slice(0, 20) },
                { title: "Breaking the glass", songs: intlFirst(glassBreakingSongs).slice(0, 20) },
                { title: "First dance", songs: intlFirst(slowDanceSongs).slice(0, 20) },
              ]}
            />
          ),
        },
        {
          id: "entrance",
          title: "Choosing your chuppah entrance song",
          paragraphs: [
            "Your entrance song should move you, not just sound pretty. Choose a song with a calm tempo for an unhurried walk and a strong opening, because the walk usually ends before the second chorus.",
            "If you walk in separately, you can choose two songs. A song that belongs to each of you tells your guests something about you before you've said a word.",
          ],
        },
        {
          id: "glass",
          title: "The breaking-the-glass song",
          paragraphs: [
            "Breaking the glass is the moment the ceremony becomes a celebration. As soon as the glass breaks and everyone shouts Mazel Tov, the song has to come in and lift the room, so it is usually more upbeat than the entrance song: a happy Israeli hit or an international song everyone knows.",
          ],
        },
        {
          id: "after",
          title: "Music after the chuppah",
          paragraphs: [
            "After the glass breaks there is usually a transition: congratulations, photos and finding seats. It's not the moment to open the dance floor at full power. The music should stay happy and festive without pushing people to dance. The first real dance set comes after your entrance to the hall.",
          ],
        },
      ]}
      reviewsEn={[translatedReview("michal")]}
      faq={[
        {
          q: "When do we choose the chuppah songs?",
          a: "In the music meeting, a few weeks before the wedding. Couples who live abroad do it with me over Zoom. If you don't have a final choice yet, I'll play you options until you both agree.",
        },
        {
          q: "Can we choose a song that isn't on the list?",
          a: "Of course. The lists are a starting point. Any song that's right for you can be played, and the questionnaire lets you add your own song or a link.",
        },
        {
          q: "Hebrew or English songs for the chuppah?",
          a: "Whatever moves you. Many couples with family in Israel and in the US choose a Hebrew song for walking in and an international song for the first dance, or the other way around.",
        },
      ]}
      ctaTitle="Let's choose your songs together"
      ctaText="Send me your wedding date and location, in Israel or in the US, and we'll go through your chuppah songs in the music meeting."
    />
  );
}
