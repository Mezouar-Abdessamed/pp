import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Search, X } from "lucide-react";
import { bosses, characters, locations } from "@/lib/game-data";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/site/shared";
import { media } from "@/lib/media";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/codex")({
  head: () => pageMeta("Game Codex", "Search the complete PASS OR PERISH encyclopedia: lore, characters, spells, bosses, locations, and gameplay systems."),
  component: CodexPage,
});

type Category = "Lore" | "Characters" | "Abilities" | "Bosses" | "World" | "Gameplay";
type Path = "/story" | "/characters" | "/abilities" | "/bestiary" | "/world" | "/gameplay";
type Entry = { title: string; subtitle: string; category: Category; to: Path; text: string; image?: string };

const entries: Entry[] = [
  { title: "The disappearances", subtitle: "The beginning", category: "Lore", to: "/story", text: "Students vanish while their names, photographs, grades, and university accounts are erased.", image: media.campusHero },
  { title: "The final message", subtitle: "A friend's last trace", category: "Lore", to: "/story", text: "A final message describes an empty department, a strange guard, curses, magic, and a distant professor." },
  { title: "Night of the curses", subtitle: "Origin of the prison", category: "Lore", to: "/story", text: "Flickering screens and strange energy transform three professors' negative emotions into curses.", image: media.arenaAkasha },
  ...characters.map((character): Entry => ({ title: character.name, subtitle: character.title, category: "Characters", to: "/characters", text: `${character.biography} ${character.personality}`, image: character.image })),
  ...characters.flatMap((character) => character.skills.map((skill): Entry => ({ title: skill.name, subtitle: `${character.name} · ${skill.kind}`, category: "Abilities", to: "/abilities", text: `${skill.description} ${skill.damage ?? skill.healing} ${skill.visual}` }))),
  ...bosses.map((boss): Entry => ({ title: boss.name, subtitle: `${boss.title} · ${boss.subject}`, category: "Bosses", to: "/bestiary", text: `${boss.origin} ${boss.description}`, image: boss.arena })),
  ...bosses.flatMap((boss) => boss.moves.map((move): Entry => ({ title: move.name, subtitle: `${boss.name} · ${move.damage} damage`, category: "Bosses", to: "/bestiary", text: `${move.effect} Counter: ${move.counter}` }))),
  ...locations.map((location): Entry => ({ title: location.name, subtitle: location.kicker, category: "World", to: "/world", text: `${location.description} ${location.details.join(" ")}`, image: location.image })),
  { title: "HP · Health Points", subtitle: "Starting value: 100", category: "Gameplay", to: "/gameplay", text: "Boss combat health. Zero HP costs one LP. Upgrades add 50 maximum HP; side quests can restore health." },
  { title: "EC · Exam Chances", subtitle: "Starting value: 0", category: "Gameplay", to: "/gameplay", text: "Examination attempts. Zero EC triggers a side-scrolling boss fight. Upgrades add one chance." },
  { title: "LP · Life Points", subtitle: "Starting value: 0", category: "Gameplay", to: "/gameplay", text: "Lives. Zero LP erases upgrades, completed stages, progress, and side-quest spells." },
  { title: "Combat & exploration", subtitle: "Two perspectives", category: "Gameplay", to: "/gameplay", text: "Top-down exploration shifts to side-scrolling combat. Move, jump, attack, cast magic, and read telegraphs.", image: media.arenaLinus },
];

const filters = ["All", "Lore", "Characters", "Abilities", "Bosses", "World", "Gameplay"] as const;

export default function CodexPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return entries.filter((entry) => (filter === "All" || entry.category === filter) && (!normalized || `${entry.title} ${entry.subtitle} ${entry.text}`.toLowerCase().includes(normalized)));
  }, [query, filter]);

  return (
    <>
      <PageHero eyebrow="The complete encyclopedia" title="The Game Codex" description="Search every recovered record: forbidden lore, student biographies, magical abilities, boss patterns, locations, and survival systems." image={media.secondFloor} />

      <section className="section-shell py-16 md:py-24">
        <div className="ornate-panel rune-corners p-5 sm:p-7">
          <label htmlFor="codex-search" className="eyebrow"><BookOpen size={14} /> Search the archive</label>
          <div className="mt-4 flex items-center gap-3 border-b border-input focus-within:border-gold">
            <Search className="shrink-0 text-gold" size={24} />
            <input id="codex-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try “Ice Crown”, “Akasha”, or “LP”…" className="min-w-0 flex-1 bg-transparent py-4 font-display text-lg text-foreground outline-none placeholder:text-muted-foreground/60 sm:text-2xl" />
            {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="flex size-10 items-center justify-center text-muted-foreground hover:text-gold"><X size={18} /></button>}
          </div>
          <div className="mt-5 flex gap-2 overflow-x-auto pb-2 no-scrollbar" aria-label="Codex categories">
            {filters.map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className={cn("shrink-0 border px-3 py-2 text-[9px] font-bold tracking-[0.14em] uppercase", filter === item ? "border-gold bg-secondary text-gold" : "border-border text-muted-foreground hover:text-foreground")}>{item}</button>)}
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between border-b border-border pb-4"><p className="text-xs text-muted-foreground"><strong className="font-display text-xl text-gold">{results.length}</strong> records recovered</p><span className="text-[9px] tracking-widest text-muted-foreground uppercase">UHBC restricted archive</span></div>

        {results.length > 0 ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((entry, index) => (
              <Link key={`${entry.category}-${entry.title}`} to={entry.to} className="group relative flex min-h-56 flex-col justify-end overflow-hidden border border-border bg-card p-6 transition-colors hover:border-input">
                {entry.image && <><img src={entry.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-20 transition-all duration-500 group-hover:scale-105 group-hover:opacity-30" /><div className="absolute inset-0 bg-gradient-to-t from-card via-card/90 to-card/30" /></>}
                <div className="relative">
                  <div className="flex items-center justify-between gap-3"><span className="eyebrow">{entry.category}</span><span className="font-display text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span></div>
                  <h2 className="mt-5 text-xl text-foreground transition-colors group-hover:text-gold">{entry.title}</h2>
                  <p className="mt-1 text-xs text-muted-foreground">{entry.subtitle}</p>
                  <p className="mt-4 line-clamp-2 text-xs leading-6 text-muted-foreground">{entry.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[9px] font-bold tracking-widest text-gold uppercase">Open record <ArrowRight size={13} /></span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center"><Search className="mx-auto text-gold" size={30} /><h2 className="mt-5 text-2xl text-foreground">No record survives that search.</h2><p className="mt-3 text-sm text-muted-foreground">Try another name, spell, location, or gameplay term.</p><button type="button" className="btn-secondary mt-6" onClick={() => { setQuery(""); setFilter("All"); }}>Reset the archive</button></div>
        )}
      </section>
    </>
  );
}
