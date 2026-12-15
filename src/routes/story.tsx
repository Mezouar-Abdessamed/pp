import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, FileWarning, Mail, Moon, Quote } from "lucide-react";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { bosses } from "@/lib/game-data";
import { NextChapter, PageHero, Reveal, SectionHeading } from "@/components/site/shared";

export const Route = createFileRoute("/story")({
  head: () => pageMeta("Story & Lore", "Uncover the erased students, the final message, and the night three professors became curses in PASS OR PERISH."),
  component: StoryPage,
});

const chapters = [
  { number: "I", title: "The first erasure", text: "At Hassiba Ben Bouali University, everything was ordinary—until a student disappeared. Then another. There were no traces, no explanations, and no one who could say what had happened." },
  { number: "II", title: "A missing existence", text: "Stranger than the disappearances was what followed. Students and professors began behaving as though the missing had never existed. Their names, photographs, grades, and university accounts vanished from every record." },
  { number: "III", title: "The last message", text: "One night, a friend sent a message from inside the Computer Science department. He described empty rooms, a strange guard speaking of curses and magic, and a distant figure who looked like a professor. Then he disappeared too." },
];

export default function StoryPage() {
  return (
    <>
      <PageHero eyebrow="The forbidden archive" title="A university that forgets its students." description="What began as a disappearance became an erasure. Follow the final traces toward the Computer Science department and the night its professors became something else." image={media.campusHero} />

      <section className="section-shell py-20 md:py-28">
        <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <Reveal>
            <div className="lg:sticky lg:top-32">
              <SectionHeading eyebrow="Story & Lore" title="Before the curse, there was silence." description="The official records are incomplete. These are the events that could be reconstructed." />
            </div>
          </Reveal>
          <div>
            {chapters.map((chapter, index) => (
              <Reveal key={chapter.number} delay={index * 70} className="relative border-l border-input pb-14 pl-8 last:pb-0 sm:pl-12">
                <span className="absolute top-0 -left-5 flex size-10 items-center justify-center border border-input bg-background font-display text-sm text-gold">{chapter.number}</span>
                <p className="text-[10px] font-bold tracking-[0.2em] text-gold uppercase">Recovered chapter</p>
                <h2 className="mt-3 text-2xl text-foreground sm:text-3xl">{chapter.title}</h2>
                <p className="mt-4 text-sm leading-8 text-muted-foreground sm:text-base">{chapter.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-night py-20 md:py-28">
        <div className="section-shell grid items-center gap-12 lg:grid-cols-[1fr_0.85fr]">
          <Reveal>
            <span className="eyebrow"><Mail size={14} /> Final transmission</span>
            <div className="ornate-panel rune-corners mt-7 p-7 sm:p-10">
              <div className="flex items-center justify-between border-b border-border pb-4 text-[10px] tracking-widest text-muted-foreground uppercase"><span>From: Your friend</span><span>23:47</span></div>
              <div className="mt-6 space-y-4 font-display text-lg leading-8 text-parchment sm:text-xl">
                <p>“Something strange is happening in Computer Science.”</p>
                <p>“Everyone who enters never comes out. I went inside to investigate. It is empty here. Unsettling.”</p>
                <p>“The strange guard kept talking about curses and magic. What a madman!”</p>
                <p>“I saw someone who looks like a professor. I am going to speak to him.”</p>
              </div>
              <p className="mt-7 border-t border-border pt-5 text-xs tracking-widest text-destructive uppercase">No further messages received</p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative min-h-[420px] overflow-hidden border border-border">
              <img src={media.campusHero} alt="The cursed university at night" className="absolute inset-0 size-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-background/45" />
              <div className="absolute right-6 bottom-6 left-6 bg-background/85 p-5 backdrop-blur-md">
                <p className="eyebrow">Your objective</p>
                <p className="mt-2 font-display text-xl text-foreground">Find your friend. Learn who is being taken. Return alive.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-shell py-20 md:py-28">
        <Reveal><SectionHeading eyebrow="The Department Guard" title="“You are searching for the missing students too?”" description="At the entrance, the guard reveals what the university cannot remember. Three creatures appeared after one inexplicable night. Their purpose: control the students they deem unworthy. Only by overcoming them can anyone reach the truth." align="center" /></Reveal>
        <Reveal className="relative mx-auto mt-10 max-w-2xl text-center">
          <img src={media.animeGuard} alt="The Department Guard" className="character-portrait mx-auto h-80 w-auto object-contain" loading="lazy" />
          <Quote className="mx-auto text-gold" size={24} />
          <p className="mt-4 font-display text-xl leading-8 text-parchment">“Every student who enters this department fails to return. If you want the truth, you must pass the three beings that now rule it.”</p>
        </Reveal>
      </section>

      <section className="border-y border-border bg-secondary/20 py-20 md:py-28">
        <div className="section-shell">
          <Reveal><SectionHeading eyebrow="Night of the curses" title="Three convictions. Three monstrous authorities." description="Computer screens began to flicker. A strange energy flooded the department. The professors' negative emotions became curses—and the building became a prison." /></Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {bosses.map((boss, index) => (
              <Reveal key={boss.id} delay={index * 90}>
                <article data-theme={boss.theme} className="ornate-panel h-full p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4"><span className="theme-text font-display text-4xl">0{index + 1}</span><Moon className="theme-text" size={20} /></div>
                  <h3 className="mt-7 text-2xl text-foreground">{boss.name}</h3>
                  <p className="theme-text mt-1 text-[10px] font-bold tracking-[0.18em] uppercase">{boss.title}</p>
                  <p className="mt-5 text-sm leading-7 text-muted-foreground">{boss.origin}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 flex items-start gap-4 border border-destructive/35 bg-destructive/10 p-5">
            <FileWarning className="mt-1 shrink-0 text-destructive" size={20} />
            <p className="text-sm leading-7 text-parchment"><strong className="font-display text-lg">The curse spreads.</strong><br /><span className="text-muted-foreground">Those who approach the department begin awakening mysterious magical abilities. What yours will become is yours to discover.</span></p>
          </Reveal>
        </div>
      </section>

      <section className="section-shell py-20 text-center md:py-24">
        <Reveal>
          <span className="eyebrow">The choice</span>
          <h2 className="mx-auto mt-5 max-w-4xl text-4xl leading-tight text-foreground sm:text-5xl">Will you pass their trials, or perish under their judgment?</h2>
          <Link to="/gameplay" className="btn-primary mt-8">Learn the rules <ArrowRight size={15} /></Link>
        </Reveal>
      </section>

      <NextChapter to="/characters" label="Next record" title="Meet the four students" />
    </>
  );
}
