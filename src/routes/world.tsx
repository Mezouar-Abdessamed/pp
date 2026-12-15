import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Expand, Map, MapPin, ScanSearch } from "lucide-react";
import { locations } from "@/lib/game-data";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { NextChapter, PageHero, Reveal, SectionHeading } from "@/components/site/shared";
import { ImageLightbox } from "@/components/site/image-lightbox";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/world")({
  head: () => pageMeta("World & Locations", "Explore the campus and all three floors of the cursed Computer Science department through original maps and location records."),
  component: WorldPage,
});

function WorldPage() {
  const [activeId, setActiveId] = useState(locations[0]?.id ?? "campus");
  const [expanded, setExpanded] = useState(false);
  const active = locations.find((location) => location.id === activeId) ?? locations[0]!;

  return (
    <>
      <PageHero eyebrow="UHBC · Cartography archive" title="The department is a prison with three floors." description="Trace the path from the university's empty avenues to the library above. Every room holds a clue, an examination, or an authority waiting to be challenged." image={media.campusMap} />

      <section className="section-shell py-16 md:py-24">
        <div className="grid gap-4 md:grid-cols-4" role="tablist" aria-label="Choose a location">
          {locations.map((location, index) => (
            <button key={location.id} type="button" role="tab" aria-selected={active.id === location.id} onClick={() => setActiveId(location.id)} className={cn("border p-4 text-left transition-colors", active.id === location.id ? "border-gold bg-secondary" : "border-border bg-card/45 hover:border-input")}>
              <span className="font-display text-xs text-gold">0{index + 1}</span>
              <strong className="mt-2 block font-display text-sm text-foreground">{location.name}</strong>
              <span className="mt-1 block text-[9px] tracking-wider text-muted-foreground uppercase">{location.kicker}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.55fr_0.75fr]">
          <div className="ornate-panel relative overflow-hidden p-3 sm:p-5">
            <div className="absolute top-7 left-7 z-10 border border-input bg-background/85 px-3 py-2 text-[9px] tracking-widest text-gold uppercase backdrop-blur-md"><Map size={13} className="mr-2 inline" /> Original game map</div>
            <button type="button" onClick={() => setExpanded(true)} className="group relative block w-full cursor-zoom-in overflow-hidden bg-night" aria-label={`Expand ${active.name} map`}>
              <img key={active.id} src={active.image} alt={`${active.name} original game map`} className="map-image aspect-[16/10] w-full object-contain transition-transform duration-700 group-hover:scale-[1.025]" />
              <span className="absolute right-4 bottom-4 flex size-11 items-center justify-center border border-input bg-background/85 text-gold backdrop-blur-md"><Expand size={18} /></span>
            </button>
          </div>
          <div className="flex flex-col justify-center border border-border bg-card/45 p-7 sm:p-9">
            <span className="eyebrow"><MapPin size={13} /> {active.kicker}</span>
            <h2 className="mt-4 text-3xl text-foreground">{active.name}</h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">{active.description}</p>
            <div className="mt-7 border-t border-border pt-6">
              <h3 className="text-sm text-foreground">Points of interest</h3>
              <ul className="mt-4 space-y-3">
                {active.details.map((detail, index) => <li key={detail} className="flex items-center gap-3 text-sm text-muted-foreground"><span className="font-display text-[10px] text-gold">0{index + 1}</span>{detail}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-night py-20 md:py-24">
        <div className="section-shell grid items-center gap-12 md:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Exploration" title="Look closer. The ordinary is evidence." description="Move through the campus and department in a top-down perspective. Follow the central avenue, enter through the blue doors, climb staircases, and inspect anything that feels out of place." />
            <div className="mt-7 flex flex-wrap gap-3 text-[10px] font-bold tracking-wider text-foreground uppercase"><span className="border border-input px-3 py-2">WASD / ZQSD to move</span><span className="border border-input px-3 py-2">E to inspect</span><span className="border border-input px-3 py-2">M for map</span></div>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative overflow-hidden border border-border">
              <img src={media.campusHero} alt="The round-fronted Computer Science department" className="aspect-[16/10] w-full object-cover" loading="lazy" />
              <div className="absolute right-5 bottom-5 left-5 flex items-center gap-3 bg-background/85 p-4 backdrop-blur-md"><ScanSearch className="shrink-0 text-gold" size={20} /><p className="text-xs leading-6 text-muted-foreground">The guard remains near the entrance. Return whenever you need the rules explained again.</p></div>
            </div>
          </Reveal>
        </div>
      </section>

      <NextChapter to="/gameplay" label="Field manual" title="Learn how to survive" />
      {expanded && <ImageLightbox src={active.image} alt={`${active.name} full map`} caption={`${active.name} · UHBC archive`} onClose={() => setExpanded(false)} />}
    </>
  );
}
