import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Clock3, Flower2, Keyboard, Snowflake, Sparkles, Volume2, Zap } from "lucide-react";
import { characters } from "@/lib/game-data";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { NextChapter, PageHero, Reveal, SectionHeading } from "@/components/site/shared";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/abilities")({
  head: () => pageMeta("Abilities & Skills", "Study every character spell, exact damage values, healing, cooldowns, visual effects, and combat roles."),
  component: AbilitiesPage,
});

const icons = { corazon: Snowflake, astraea: Flower2, azeal: Volume2, mel: Zap };

function AbilitiesPage() {
  const [activeId, setActiveId] = useState(characters[0]?.id ?? "corazon");
  const active = characters.find((character) => character.id === activeId) ?? characters[0]!;
  const Icon = icons[active.id as keyof typeof icons];

  return (
    <>
      <PageHero eyebrow="Arcane disciplines" title="Turn your scars into sorcery." description="A complete field guide to the eight spells awakened by the curse: their damage, effects, timing, and visual signatures." image={media.arenaAkasha} />

      <section className="section-shell py-16 md:py-24">
        <div className="flex gap-2 overflow-x-auto pb-3 no-scrollbar" role="tablist" aria-label="Character abilities">
          {characters.map((character) => (
            <button key={character.id} type="button" role="tab" aria-selected={active.id === character.id} onClick={() => setActiveId(character.id)} data-theme={character.theme} className={cn("min-w-40 border px-5 py-4 font-display text-sm transition-colors", active.id === character.id ? "theme-border theme-text bg-secondary" : "border-border text-muted-foreground hover:text-foreground")}>{character.name}</button>
          ))}
        </div>

        <div data-theme={active.theme} className="mt-8 grid items-center gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div className="relative flex min-h-[480px] items-end justify-center overflow-hidden border border-border bg-gradient-to-b from-secondary/65 to-night">
            <Icon className="theme-text pulse-rune absolute top-20 left-1/2 size-52 -translate-x-1/2 opacity-20" strokeWidth={0.6} />
            <img key={active.id} src={active.image} alt={active.name} className="character-portrait relative z-10 max-h-[520px] w-auto object-contain" />
          </div>
          <div>
            <span className="eyebrow">{active.affinity} discipline · {active.role}</span>
            <h2 className="mt-4 text-4xl text-foreground sm:text-5xl">{active.name}</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">Two initial spells are available in boss combat. Side quests can awaken up to three additional magical skills, expanding a student's available grimoire to five.</p>
            <div className="mt-8 space-y-5">
              {active.skills.map((skill, index) => (
                <Reveal key={skill.name} delay={index * 90}>
                  <article className="ornate-panel p-6 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div><p className="theme-text text-[10px] font-bold tracking-[0.18em] uppercase">{skill.kind}</p><h3 className="mt-2 text-2xl text-foreground">{skill.name}</h3></div>
                      <span className="flex items-center gap-2 border border-input px-3 py-2 text-[10px] font-bold tracking-wider text-foreground"><Keyboard size={13} className="theme-text" /> {skill.key}</span>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-muted-foreground">{skill.description}</p>
                    <div className="mt-6 grid gap-4 border-t border-border pt-5 sm:grid-cols-3">
                      <div><span className="text-[9px] font-bold tracking-widest text-muted-foreground uppercase">Output</span><p className="theme-text mt-1 font-display text-sm">{skill.damage ?? skill.healing}</p></div>
                      <div><span className="text-[9px] font-bold tracking-widest text-muted-foreground uppercase">Recovery</span><p className="mt-1 flex items-center gap-2 font-display text-sm text-foreground"><Clock3 size={13} className="theme-text" />{skill.cooldown}</p></div>
                      <div><span className="text-[9px] font-bold tracking-widest text-muted-foreground uppercase">Key</span><p className="mt-1 font-display text-sm text-foreground">{index === 0 ? "Primary" : "Secondary"}</p></div>
                    </div>
                    <p className="mt-5 flex items-start gap-2 text-xs leading-6 text-muted-foreground"><Sparkles size={14} className="theme-text mt-1 shrink-0" /><span><strong className="text-foreground">Visual effect:</strong> {skill.visual}</span></p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-night py-20">
        <div className="section-shell">
          <SectionHeading eyebrow="The grimoire" title="Power has limits. Knowledge expands them." description="Start with two magical skills in boss combat. Complete side quests to acquire as many as three more, then choose the combination that fits your strategy." align="center" />
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-5 gap-2 sm:gap-4">
            {["I", "II", "III", "IV", "V"].map((number, index) => <Reveal key={number} delay={index * 70}><div className={cn("flex aspect-square items-center justify-center border font-display text-xl", index < 2 ? "border-gold bg-secondary text-gold" : "border-dashed border-input text-muted-foreground")}><span>{number}</span></div><p className="mt-2 text-center text-[9px] tracking-wider text-muted-foreground uppercase">{index < 2 ? "Initial" : "Side quest"}</p></Reveal>)}
          </div>
        </div>
      </section>

      <NextChapter to="/bestiary" label="Know your opponent" title="Enter the bestiary" />
    </>
  );
}
