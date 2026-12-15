import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Heart, Shield, Sparkles } from "lucide-react";
import { characters, baseStats } from "@/lib/game-data";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { NextChapter, PageHero, Reveal, StatBlock } from "@/components/site/shared";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/characters")({
  head: () => pageMeta("Characters", "Meet Corazon, Astraea, Azeal, and Mel. Explore their biographies, personalities, magic, and combat statistics."),
  component: CharactersPage,
});

function CharactersPage() {
  const [activeId, setActiveId] = useState(characters[0]?.id ?? "corazon");
  const active = characters.find((character) => character.id === activeId) ?? characters[0]!;

  return (
    <>
      <PageHero eyebrow="Student records · 04 recovered" title="Power born from what they lost." description="Four students enter the cursed department with different pasts, different magic, and one shared refusal: to disappear without a fight." image={media.loading} />

      <section className="section-shell py-14 md:py-20">
        <div role="tablist" aria-label="Choose a character" className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          {characters.map((character, index) => (
            <button
              key={character.id}
              type="button"
              role="tab"
              aria-selected={active.id === character.id}
              aria-controls="character-record"
              onClick={() => setActiveId(character.id)}
              data-theme={character.theme}
              className={cn(
                "group relative flex min-h-24 items-center gap-3 overflow-hidden border p-3 text-left transition-all sm:p-4",
                active.id === character.id ? "theme-border bg-secondary" : "border-border bg-card/50 hover:border-input",
              )}
            >
              <span className="theme-text font-display text-xs">0{index + 1}</span>
              <span><strong className="block font-display text-sm text-foreground sm:text-lg">{character.name}</strong><span className="mt-1 block text-[9px] tracking-wider text-muted-foreground uppercase">{character.title}</span></span>
            </button>
          ))}
        </div>

        <div id="character-record" role="tabpanel" data-theme={active.theme} className="mt-6 grid min-h-[720px] overflow-hidden border border-border bg-card lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative flex min-h-[500px] items-end justify-center overflow-hidden border-b border-border bg-gradient-to-b from-secondary/70 to-night lg:min-h-full lg:border-r lg:border-b-0">
            <div className="absolute top-1/2 left-1/2 aspect-square w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-border" />
            <div className="pulse-rune absolute top-1/2 left-1/2 aspect-square w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-input" />
            <span className="absolute top-8 left-8 font-display text-[10px] tracking-[0.25em] text-muted-foreground uppercase">UHBC student archive</span>
            <span className="theme-text absolute top-8 right-8 font-display text-sm">✦</span>
            <img key={active.id} src={active.image} alt={`${active.name}, ${active.title}`} className="character-portrait float-slow relative z-10 max-h-[620px] w-auto max-w-[95%] object-contain object-bottom" />
            <div className="absolute right-0 bottom-0 left-0 z-20 bg-gradient-to-t from-background to-transparent p-7 pt-24 text-center">
              <p className="theme-text text-[10px] font-bold tracking-[0.25em] uppercase">{active.affinity} affinity</p>
              <h2 className="mt-2 text-4xl text-on-dark sm:text-5xl">{active.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{active.title}</p>
            </div>
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
            <span className="eyebrow">Biography</span>
            <blockquote className="theme-text mt-6 border-l pl-5 font-display text-xl leading-8 sm:text-2xl">“{active.quote}”</blockquote>
            <p className="mt-7 text-sm leading-8 text-muted-foreground">{active.biography}</p>
            <div className="mt-8 border-t border-border pt-7">
              <h3 className="flex items-center gap-2 text-sm text-foreground"><BookOpen size={15} className="theme-text" /> Personality</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{active.personality}</p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-7 sm:grid-cols-4">
              <StatBlock value={String(baseStats.hp)} label="Base HP" />
              <StatBlock value={active.signature} label="Signature" detail="Max damage" />
              <StatBlock value="02" label="Skills" detail="Initial slots" />
              <StatBlock value={active.affinity} label="Affinity" />
            </div>
            <Link to="/abilities" className="btn-primary mt-9 self-start">View abilities <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-night py-16">
        <div className="section-shell grid gap-8 md:grid-cols-3">
          {[{ icon: Heart, title: "Shared vitality", text: "Every student begins with 100 HP. Upgrades can raise that limit." }, { icon: Sparkles, title: "Distinct magic", text: "Two signature abilities define each student's approach to combat." }, { icon: Shield, title: "One purpose", text: "Break the professors' curses and uncover what happened to the missing." }].map((item, index) => (
            <Reveal key={item.title} delay={index * 80}><item.icon className="text-gold" size={23} /><h3 className="mt-4 text-lg text-foreground">{item.title}</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">{item.text}</p></Reveal>
          ))}
        </div>
      </section>

      <NextChapter to="/abilities" label="Continue the record" title="Master their abilities" />
    </>
  );
}
