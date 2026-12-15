import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, BookOpen, Play, Sparkles } from "lucide-react";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { bosses, characters } from "@/lib/game-data";
import { Reveal, RuneDivider, SectionHeading } from "@/components/site/shared";
import { TrailerModal } from "@/components/site/trailer-modal";

export const Route = createFileRoute("/")({
  head: () => pageMeta("Official Game Website", "Enter the cursed university of PASS OR PERISH. Discover the story, heroes, bosses, world, and gameplay of this 2D fantasy RPG."),
  component: HomePage,
});

function HomePage() {
  const [trailerOpen, setTrailerOpen] = useState(false);

  return (
    <>
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden border-b border-border pt-24 pb-20">
        <div className="absolute inset-0" aria-hidden="true">
          <img src={media.campusHero} alt="" className="hero-breathe size-full object-cover" />
          <div className="absolute inset-0 bg-background/25" />
          <div className="hero-shade absolute inset-0" />
        </div>
        <div className="section-shell relative z-10 flex flex-col items-center text-center">
          <p className="eyebrow mb-5 text-gold-light">A 2D Fantasy RPG</p>
          <img src={media.logo} alt="PASS OR PERISH" className="float-slow w-[min(620px,92vw)] drop-shadow-2xl" />
          <RuneDivider className="mt-5" />
          <h1 className="mt-6 max-w-3xl text-2xl leading-snug font-normal text-on-dark sm:text-4xl">Knowledge is your only way out.</h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-parchment/80 sm:text-base">
            Students are vanishing. Their names are disappearing from every record. Enter the cursed department, survive its professors, and uncover what remains.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => setTrailerOpen(true)} className="btn-primary"><Play size={15} fill="currentColor" /> Watch trailer</button>
            <Link to="/codex" className="btn-secondary"><BookOpen size={16} /> Enter the Codex</Link>
          </div>
          <div className="mt-12 flex items-center gap-5 text-[9px] font-bold tracking-[0.2em] text-parchment/60 uppercase">
            <span>Explore</span><span className="text-gold">✦</span><span>Endure</span><span className="text-gold">✦</span><span>Pass</span>
          </div>
        </div>
        <a href="#the-disappearance" aria-label="Discover the story" className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-gold"><ArrowDown className="animate-bounce" size={20} /></a>
      </section>

      <section id="the-disappearance" className="section-shell grid items-center gap-12 py-20 md:grid-cols-2 md:py-28 lg:gap-20">
        <Reveal>
          <SectionHeading
            eyebrow="Chapter I · The disappearance"
            title="Some students never existed. Or so the records say."
            description="At Hassiba Ben Bouali University, a student's disappearance is only the beginning. Names, photographs, grades, and accounts vanish with them—until even their friends begin to forget."
          />
          <p className="mt-6 text-sm leading-7 text-muted-foreground">Then a final message arrives from inside the Computer Science department. Its sender is never seen again.</p>
          <Link to="/story" className="mt-7 inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-gold uppercase hover:text-gold-light">Uncover the story <ArrowRight size={15} /></Link>
        </Reveal>
        <Reveal delay={120} className="relative">
          <div className="ornate-panel rune-corners overflow-hidden">
            <img src={media.campusHero} alt="The university split between a warm sunset and a violet curse" className="aspect-[4/3] w-full object-cover" />
            <div className="absolute right-5 bottom-5 left-5 border border-input bg-background/85 p-5 backdrop-blur-md">
              <p className="text-[10px] tracking-[0.2em] text-gold uppercase">Recovered message · 23:47</p>
              <p className="mt-2 font-display text-lg text-foreground">“Everyone who enters never comes out.”</p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-border bg-night py-20 md:py-28">
        <div className="section-shell">
          <Reveal><SectionHeading eyebrow="The three curses" title="Meet your professors." description="Three negative convictions became three terrible entities. Pass their examinations—or face the authority they have become." align="center" /></Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {bosses.map((boss, index) => (
              <Reveal key={boss.id} delay={index * 100}>
                <Link to="/bestiary" className="group relative block min-h-[440px] overflow-hidden border border-border" data-theme={boss.theme}>
                  <img src={boss.arena} alt={`${boss.name}'s cursed arena`} className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-transparent" />
                  <img src={boss.image} alt={boss.name} className="character-portrait absolute top-10 left-1/2 h-64 w-auto -translate-x-1/2 object-contain transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-center">
                    <span className="eyebrow">{boss.subject}</span>
                    <h3 className="mt-2 text-2xl text-on-dark">{boss.name}</h3>
                    <p className="mt-1 text-xs tracking-[0.12em] text-muted-foreground uppercase">{boss.title}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell py-20 md:py-28">
        <Reveal><SectionHeading eyebrow="Choose your student" title="Four souls. Four forms of defiance." description="Each student carries a different past and a different magic. Learn their stories, master their spells, and decide who will face the curses." /></Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {characters.map((character, index) => (
            <Reveal key={character.id} delay={index * 80}>
              <Link to="/characters" data-theme={character.theme} className="group relative block overflow-hidden border border-border bg-gradient-to-b from-secondary/60 to-night pt-6">
                <span className="absolute top-4 left-4 font-display text-xs text-muted-foreground">0{index + 1}</span>
                <div className="absolute inset-x-8 top-16 aspect-square rounded-full border border-border opacity-60 transition-transform duration-700 group-hover:rotate-45" />
                <img src={character.image} alt={character.name} className="character-portrait relative mx-auto h-[330px] w-auto object-contain object-bottom transition-transform duration-500 group-hover:-translate-y-2" loading="lazy" />
                <div className="relative border-t border-border bg-background/80 p-5 text-center">
                  <p className="theme-text text-[9px] font-bold tracking-[0.2em] uppercase">{character.affinity}</p>
                  <h3 className="mt-1 text-xl text-foreground">{character.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{character.title}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center"><Link to="/characters" className="btn-secondary">View character records <ArrowRight size={15} /></Link></div>
      </section>

      <section className="relative overflow-hidden border-y border-border py-24 md:py-32">
        <img src={media.groundFloor} alt="The ground floor of the Computer Science department" className="absolute inset-0 size-full object-cover opacity-25" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/45" />
        <div className="section-shell relative">
          <Reveal className="max-w-xl">
            <span className="eyebrow"><Sparkles size={13} /> The cursed department</span>
            <h2 className="mt-5 text-4xl leading-tight text-on-dark sm:text-5xl">Every corridor remembers.</h2>
            <p className="mt-6 text-sm leading-7 text-parchment/75">Cross the campus, climb three forbidden floors, inspect abandoned classrooms, and follow the traces left by missing students.</p>
            <Link to="/world" className="btn-primary mt-8">Explore the university <ArrowRight size={15} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="section-shell grid gap-8 py-16 text-center sm:grid-cols-3 md:py-20">
        {[ ["03", "Cursed professors"], ["04", "Playable students"], ["01", "Chance before the fight"] ].map(([value, label]) => (
          <Reveal key={label}><strong className="font-display text-5xl font-normal text-gold">{value}</strong><p className="mt-2 text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">{label}</p></Reveal>
        ))}
      </section>

      <TrailerModal open={trailerOpen} onClose={() => setTrailerOpen(false)} />
    </>
  );
}
