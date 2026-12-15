import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BookCheck, Heart, Keyboard, LifeBuoy, RotateCcw, ScrollText, Swords } from "lucide-react";
import { baseStats } from "@/lib/game-data";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { NextChapter, PageHero, Reveal, SectionHeading } from "@/components/site/shared";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/gameplay")({
  head: () => pageMeta("Gameplay Guide", "Master exploration, examinations, side-scrolling boss combat, HP, EC, LP, upgrades, spells, and keyboard controls."),
  component: GameplayPage,
});

const controls = [
  ["Move", "WASD / ZQSD / Arrows"], ["Run", "Hold Shift"], ["Inspect / Enter", "E"], ["Current map", "M"], ["Basic attack", "Space"], ["Magic", "Q + E / A + E"], ["Fight movement", "A + D / Q + D"], ["Jump", "W / Z / ↑"], ["Exam answers", "A · B · C · D"], ["Pause", "Esc / P"],
];

function ExamDemo() {
  const [answer, setAnswer] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const options = ["To manage computer resources", "To create images", "To browse the Internet", "To play music"];
  const correct = answer === 0;
  const reset = () => { setAnswer(null); setSubmitted(false); };

  return (
    <div className="ornate-panel p-6 sm:p-8">
      <div className="flex items-center justify-between border-b border-border pb-4"><span className="eyebrow">Operating Systems</span><span className="text-[10px] font-bold tracking-widest text-gold">EC {baseStats.ec}</span></div>
      <h3 className="mt-6 text-xl leading-8 text-foreground">What is the main function of an operating system?</h3>
      <div className="mt-6 grid gap-2">
        {options.map((option, index) => (
          <button key={option} type="button" disabled={submitted} onClick={() => setAnswer(index)} className={cn("flex items-center gap-3 border p-3 text-left text-sm transition-colors", answer === index ? "border-gold bg-secondary text-foreground" : "border-border text-muted-foreground hover:border-input", submitted && index === 0 && "border-gold text-gold")}>
            <span className="flex size-7 shrink-0 items-center justify-center border border-input font-display text-[10px]">{String.fromCharCode(65 + index)}</span>{option}
          </button>
        ))}
      </div>
      {submitted && <div role="status" className={cn("mt-5 border p-4 text-sm", correct ? "border-gold bg-secondary/40 text-parchment" : "border-destructive/50 bg-destructive/10 text-parchment")}><strong className="font-display text-lg">{correct ? "Passed. Choose one upgrade." : "EC depleted. The boss awaits."}</strong><p className="mt-1 text-xs text-muted-foreground">{correct ? "A correct answer lets you improve HP, EC, or LP and move to another stage." : "With no exam attempts remaining, exploration shifts into side-scrolling combat."}</p></div>}
      <div className="mt-5 flex gap-3">
        {!submitted ? <button type="button" className="btn-primary" disabled={answer === null} onClick={() => setSubmitted(true)}>Submit answer <ArrowRight size={14} /></button> : <button type="button" className="btn-secondary" onClick={reset}><RotateCcw size={14} /> Try the exam again</button>}
      </div>
    </div>
  );
}

export default function GameplayPage() {
  return (
    <>
      <PageHero eyebrow="Student survival manual" title="Answer wisely. Fight bravely. Perish permanently." description="PASS OR PERISH shifts between top-down exploration and side-scrolling magical combat. Examinations are your first battle; the professors are your last." image={media.arenaAlKhawarizmi} />

      <section className="section-shell py-20 md:py-24">
        <SectionHeading eyebrow="The three statistics" title="Three numbers decide your fate." description="Every choice feeds into a small but unforgiving survival system. Learn what each statistic protects—and what happens when it reaches zero." align="center" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            { icon: Heart, value: baseStats.hp, abbr: "HP", name: "Health Points", text: "Used in boss combat. At zero, you lose one LP. HP returns to 100 after death; side quests can restore it and upgrades add +50 maximum HP." },
            { icon: BookCheck, value: baseStats.ec, abbr: "EC", name: "Exam Chances", text: "Your remaining attempts at an examination. At zero, the exam ends and you must face the professor in side-scrolling combat. Upgrades add +1 EC." },
            { icon: LifeBuoy, value: baseStats.lp, abbr: "LP", name: "Life Points", text: "Your final safeguard. Death removes one LP. At zero, all upgrades, completed stages, progress, and acquired side-quest magic are lost." },
          ].map((stat, index) => (
            <Reveal key={stat.abbr} delay={index * 90}><article className="ornate-panel h-full p-7 text-center"><stat.icon className="mx-auto text-gold" size={26} /><strong className="mt-5 block font-display text-6xl font-normal text-gold">{stat.value}</strong><h3 className="mt-2 text-2xl text-foreground">{stat.abbr}</h3><p className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase">{stat.name}</p><p className="mt-5 text-sm leading-7 text-muted-foreground">{stat.text}</p></article></Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-night py-20 md:py-24">
        <div className="section-shell grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Interactive examination" title="Try the first question." description="This is the real opening question from Linus's Operating Systems examination. You begin with no EC, so every answer matters." />
            <div className="mt-8 space-y-5">
              {["Choose any professor and begin their examination.", "Answer correctly to upgrade one statistic and advance.", "Exhaust EC to enter side-scrolling boss combat.", "Win to upgrade and continue; lose to sacrifice LP."].map((step, index) => <div key={step} className="flex gap-4"><span className="font-display text-gold">0{index + 1}</span><p className="text-sm leading-7 text-muted-foreground">{step}</p></div>)}
            </div>
          </Reveal>
          <Reveal delay={100}><ExamDemo /></Reveal>
        </div>
      </section>

      <section className="section-shell py-20 md:py-24">
        <Reveal><SectionHeading eyebrow="Mode switching" title="From the classroom to the arena." description="Exploration uses a top-down RPG perspective. When EC reaches zero, the camera shifts into a side-view magical duel against the professor whose examination you failed." /></Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Reveal><article className="relative overflow-hidden border border-border"><img src={media.groundFloor} alt="Top-down department exploration" className="aspect-[16/10] w-full object-cover" /><div className="absolute inset-x-0 bottom-0 bg-background/90 p-5"><ScrollText className="text-gold" size={20} /><h3 className="mt-3 text-xl text-foreground">Explore & Examine</h3><p className="mt-2 text-xs leading-6 text-muted-foreground">Navigate rooms, inspect objects, find side quests, and answer subject examinations.</p></div></article></Reveal>
          <Reveal delay={100}><article className="relative overflow-hidden border border-border"><img src={media.arenaLinus} alt="Side-scrolling magical boss arena" className="aspect-[16/10] w-full object-cover" /><div className="absolute inset-x-0 bottom-0 bg-background/90 p-5"><Swords className="text-gold" size={20} /><h3 className="mt-3 text-xl text-foreground">Evade & Overcome</h3><p className="mt-2 text-xs leading-6 text-muted-foreground">Move, jump, attack, and cast two spells while reading telegraphed boss patterns.</p></div></article></Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/20 py-20 md:py-24">
        <div className="section-shell">
          <SectionHeading eyebrow="Controls" title="Your keyboard is your grimoire." description="QWERTY and AZERTY layouts are supported. Auto mode follows the keyboard detected by your browser." align="center" />
          <div className="mx-auto mt-10 grid max-w-4xl gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
            {controls.map(([action, key]) => <div key={action} className="flex items-center justify-between gap-4 bg-card px-5 py-4"><span className="text-xs text-muted-foreground">{action}</span><kbd className="flex items-center gap-2 font-display text-xs text-gold"><Keyboard size={13} />{key}</kbd></div>)}
          </div>
        </div>
      </section>

      <NextChapter to="/codex" label="All records" title="Search the complete Codex" />
    </>
  );
}
