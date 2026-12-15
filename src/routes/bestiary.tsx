import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUp, Headphones, MapPin, Move, ShieldAlert, Skull } from "lucide-react";
import { bosses } from "@/lib/game-data";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { NextChapter, Reveal, SectionHeading } from "@/components/site/shared";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/bestiary")({
  head: () => pageMeta("Enemies & Bosses", "Confront Linus, Al-Khawarizmi, and Akasha. Study their origins, cursed arenas, attacks, damage, and counterplay."),
  component: BestiaryPage,
});

function BestiaryPage() {
  const [activeId, setActiveId] = useState(bosses[0]?.id ?? "linus");
  const active = bosses.find((boss) => boss.id === activeId) ?? bosses[0]!;

  return (
    <>
      <section className="relative flex min-h-[78vh] items-end overflow-hidden border-b border-border pt-32 pb-16">
        <img key={active.id} src={active.arena} alt="" className="hero-breathe absolute inset-0 size-full object-cover" />
        <div className="hero-shade absolute inset-0" />
        <div className="section-shell relative z-10">
          <span className="eyebrow"><Skull size={14} /> Faculty bestiary · Threat level: terminal</span>
          <h1 className="mt-5 text-5xl text-on-dark sm:text-7xl">The faculty of fear.</h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-parchment/80 sm:text-base">They were professors before the curse. Now they are the examination. Learn their origins, read their warnings, and survive their judgment.</p>
        </div>
      </section>

      <section className="section-shell py-14 md:py-20">
        <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Choose a boss">
          {bosses.map((boss) => (
            <button key={boss.id} type="button" role="tab" aria-selected={active.id === boss.id} onClick={() => setActiveId(boss.id)} data-theme={boss.theme} className={cn("border px-2 py-4 font-display text-[11px] transition-colors sm:px-5 sm:text-base", active.id === boss.id ? "theme-border theme-text bg-secondary" : "border-border text-muted-foreground hover:text-foreground")}>{boss.name}</button>
          ))}
        </div>

        <div data-theme={active.theme} className="mt-6 border border-border bg-card">
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[520px] overflow-hidden border-b border-border lg:border-r lg:border-b-0">
              <img src={active.arena} alt={`${active.name}'s arena`} className="absolute inset-0 size-full object-cover opacity-65" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/25" />
              <img key={active.id} src={active.image} alt={active.name} className="character-portrait float-slow absolute inset-x-0 bottom-10 mx-auto max-h-[440px] w-auto max-w-[85%] object-contain" />
              <div className="absolute top-5 left-5 border border-input bg-background/75 px-3 py-2 text-[9px] tracking-[0.18em] text-foreground uppercase backdrop-blur-md">{active.floor}</div>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <span className="eyebrow">{active.subject}</span>
              <h2 className="mt-4 text-4xl text-foreground sm:text-5xl">{active.name}</h2>
              <p className="theme-text mt-2 font-display text-lg">{active.title}</p>
              <div className="mt-7 border-l border-input pl-5"><p className="text-[10px] font-bold tracking-[0.16em] text-foreground uppercase">Origin of the curse</p><p className="mt-3 text-sm leading-7 text-muted-foreground">{active.origin}</p></div>
              <p className="mt-6 text-sm leading-7 text-muted-foreground">{active.description}</p>
              <div className="mt-7 grid grid-cols-3 gap-4 border-t border-border pt-6">
                <div><strong className="font-display text-2xl text-gold">1400</strong><span className="block text-[9px] tracking-widest text-muted-foreground uppercase">Boss HP</span></div>
                <div><strong className="font-display text-2xl text-gold">50%</strong><span className="block text-[9px] tracking-widest text-muted-foreground uppercase">Enrage below</span></div>
                <div><strong className="font-display text-2xl text-gold">04</strong><span className="block text-[9px] tracking-widest text-muted-foreground uppercase">Attack cycle</span></div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4 border-t border-border bg-night/60 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div><p className="eyebrow"><Headphones size={13} /> Boss theme</p><p className="mt-1 text-xs text-muted-foreground">Original combat music · headphones recommended</p></div>
            <audio key={active.id} controls preload="none" src={active.track} className="h-10 w-full max-w-md">Your browser does not support audio.</audio>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-night py-20 md:py-24">
        <div className="section-shell">
          <SectionHeading eyebrow={`${active.name} · Attack pattern`} title="Read the warning. Survive the verdict." description="Every attack telegraphs its area before impact. Ground markers, attack names, and a charging bar reveal when to move or jump." />
          <div className="mt-10 overflow-x-auto border border-border">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead className="bg-secondary/60 text-[9px] font-bold tracking-[0.18em] text-gold uppercase"><tr><th className="p-4">Attack</th><th className="p-4">Damage</th><th className="p-4">Effect</th><th className="p-4">Counter</th></tr></thead>
              <tbody key={active.id} data-theme={active.theme}>
                {active.moves.map((move, index) => (
                  <tr key={move.name} className="border-t border-border bg-card/40">
                    <td className="p-5"><span className="theme-text mr-3 font-display text-xs">0{index + 1}</span><strong className="font-display text-sm font-medium text-foreground">{move.name}</strong></td>
                    <td className="p-5 font-display text-xl text-destructive">{move.damage}</td>
                    <td className="p-5 text-sm text-muted-foreground">{move.effect}</td>
                    <td className="p-5"><span className="inline-flex items-center gap-2 text-xs font-bold text-foreground">{move.counter === "Jump" ? <ArrowUp size={14} className="theme-text" /> : <Move size={14} className="theme-text" />}{move.counter}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Reveal className="mt-8 flex items-start gap-4 border border-input bg-secondary/25 p-5"><ShieldAlert className="mt-1 shrink-0 text-gold" size={20} /><p className="text-sm leading-7 text-muted-foreground"><strong className="font-display text-foreground">Enrage:</strong> below half health, bosses shorten the delay between attacks. The final move in each cycle covers the arena and must be jumped.</p></Reveal>
        </div>
      </section>

      <section className="section-shell py-16 text-center">
        <MapPin className="mx-auto text-gold" size={22} />
        <p className="mt-4 font-display text-xl text-foreground">Find each professor on their own floor.</p>
        <p className="mt-2 text-sm text-muted-foreground">Linus below. Al-Khawarizmi above. Akasha at the summit.</p>
      </section>

      <NextChapter to="/world" label="Next record" title="Explore their domain" />
    </>
  );
}
