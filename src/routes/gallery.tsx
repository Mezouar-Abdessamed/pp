import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Expand, Images, Play } from "lucide-react";
import { characters, bosses, locations } from "@/lib/game-data";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { PageHero, SectionHeading } from "@/components/site/shared";
import { ImageLightbox } from "@/components/site/image-lightbox";
import { TrailerModal } from "@/components/site/trailer-modal";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/gallery")({
  head: () => pageMeta("Gallery & Trailer", "View original character artwork, cursed arenas, university maps, environments, and the official PASS OR PERISH trailer."),
  component: GalleryPage,
});

type Category = "All" | "Characters" | "Bosses" | "Environments" | "Maps";
type GalleryItem = { src: string; title: string; subtitle: string; category: Exclude<Category, "All">; portrait?: boolean };

const items: GalleryItem[] = [
  ...characters.map((character): GalleryItem => ({ src: character.image, title: character.name, subtitle: character.title, category: "Characters", portrait: true })),
  ...bosses.map((boss): GalleryItem => ({ src: boss.arena, title: boss.name, subtitle: `${boss.title} · Combat arena`, category: "Bosses" })),
  ...bosses.map((boss): GalleryItem => ({ src: boss.image, title: boss.name, subtitle: boss.title, category: "Bosses", portrait: true })),
  { src: media.campusHero, title: "A university divided", subtitle: "The curse overtakes the campus", category: "Environments" },
  { src: media.loading, title: "The last campfire", subtitle: "Original loading artwork", category: "Environments" },
  ...locations.map((location): GalleryItem => ({ src: location.image, title: location.name, subtitle: "Original game cartography", category: "Maps" })),
];

export default function GalleryPage() {
  const [category, setCategory] = useState<Category>("All");
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const filtered = category === "All" ? items : items.filter((item) => item.category === category);

  return (
    <>
      <PageHero eyebrow="Visual archive" title="Fragments from inside the curse." description="Anime character and boss illustrations, combat environments, and the maps used to explore the university." image={media.loading} />

      <section className="section-shell py-16 md:py-24">
        <div className="relative overflow-hidden border border-border bg-night">
          <img src={media.campusHero} alt="PASS OR PERISH trailer cover" className="aspect-[21/8] min-h-72 w-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/35 to-transparent" />
          <div className="absolute inset-y-0 left-0 flex max-w-xl flex-col justify-center p-7 sm:p-12">
            <span className="eyebrow">Official trailer</span>
            <h2 className="mt-4 text-3xl text-on-dark sm:text-5xl">Witness the night it began.</h2>
            <p className="mt-4 hidden text-sm leading-7 text-parchment/75 sm:block">Watch the original PASS OR PERISH trailer and step across the threshold.</p>
            <button type="button" onClick={() => setTrailerOpen(true)} className="btn-primary mt-7 self-start"><Play size={15} fill="currentColor" /> Play trailer</button>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="Art & environments" title="The visual records" />
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar" aria-label="Filter gallery">
            {(["All", "Characters", "Bosses", "Environments", "Maps"] as Category[]).map((filter) => <button key={filter} type="button" aria-pressed={category === filter} onClick={() => setCategory(filter)} className={cn("shrink-0 border px-4 py-2 text-[10px] font-bold tracking-wider uppercase", category === filter ? "border-gold bg-secondary text-gold" : "border-border text-muted-foreground hover:text-foreground")}>{filter}</button>)}
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <button key={`${item.category}-${item.title}-${item.subtitle}`} type="button" onClick={() => setSelected(item)} className="group relative min-h-80 cursor-zoom-in overflow-hidden border border-border bg-card text-left">
              <img src={item.src} alt={item.title} loading="lazy" className={cn("absolute inset-0 size-full transition-transform duration-700 group-hover:scale-105", item.portrait ? "object-contain p-5" : "object-cover")} />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              <span className="absolute top-4 right-4 flex size-9 items-center justify-center border border-input bg-background/75 text-gold opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"><Expand size={15} /></span>
              <div className="absolute right-0 bottom-0 left-0 p-5"><p className="text-[9px] font-bold tracking-[0.18em] text-gold uppercase">{item.category}</p><h3 className="mt-1 text-lg text-on-dark">{item.title}</h3><p className="mt-1 text-xs text-muted-foreground">{item.subtitle}</p></div>
            </button>
          ))}
        </div>
        <p className="mt-8 flex items-center justify-center gap-2 text-[10px] tracking-widest text-muted-foreground uppercase"><Images size={14} className="text-gold" /> {filtered.length} recovered visual records</p>
      </section>

      {selected && <ImageLightbox src={selected.src} alt={selected.title} caption={`${selected.title} · ${selected.subtitle}`} onClose={() => setSelected(null)} />}
      <TrailerModal open={trailerOpen} onClose={() => setTrailerOpen(false)} />
    </>
  );
}
