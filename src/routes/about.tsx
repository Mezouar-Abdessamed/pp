import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Code2, GraduationCap, Music2, Users } from "lucide-react";
import { developers } from "@/lib/game-data";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { PageHero, Reveal, SectionHeading } from "@/components/site/shared";

export const Route = createFileRoute("/about")({
  head: () => pageMeta("About & Development Team", "Meet the four developers behind PASS OR PERISH and discover the project, its university setting, and its creative influences."),
  component: AboutPage,
});

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Behind the curse" title="A student project with a world of its own." description="PASS OR PERISH combines fantasy role-playing, university life, examinations, and magical boss combat into one mysterious journey through UHBC." image={media.campusHero}>
        <Link to="/codex" className="btn-primary">Explore the Codex <ArrowRight size={15} /></Link>
      </PageHero>

      <section className="section-shell py-20 md:py-28">
        <Reveal><SectionHeading eyebrow="Development team" title="The four names behind the game." description="The official in-game credits recognize four developers from the Class of UHBC." align="center" /></Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {developers.map((developer, index) => (
            <Reveal key={developer} delay={index * 80}>
              <article className="ornate-panel rune-corners h-full p-7 text-center">
                <span className="font-display text-sm text-gold">0{index + 1}</span>
                <div className="mx-auto mt-6 flex size-16 items-center justify-center rounded-full border border-input bg-secondary"><GraduationCap className="text-gold" size={26} /></div>
                <h2 className="mt-6 text-lg leading-7 text-foreground">{developer}</h2>
                <p className="mt-2 text-[10px] font-bold tracking-[0.18em] text-muted-foreground uppercase">Developer · Class of UHBC</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-night py-20 md:py-24">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal><SectionHeading eyebrow="Project information" title="An RPG where studying is only half the battle." description="Built around an original story and playable source, PASS OR PERISH turns the pressures of university into a literal supernatural struggle." /></Reveal>
          <Reveal delay={100}>
            <dl className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
              {[
                ["Title", "PASS OR PERISH"], ["Genre", "2D Fantasy RPG"], ["Setting", "Hassiba Ben Bouali University"], ["Primary location", "Computer Science Department"], ["Perspectives", "Top-down / Side-scrolling"], ["Core systems", "Exams · Magic · Boss combat"], ["Playable students", "Corazon · Astraea · Azeal · Mel"], ["Faculty curses", "Linus · Al-Khawarizmi · Akasha"],
              ].map(([label, value]) => <div key={label} className="bg-card p-5"><dt className="text-[9px] font-bold tracking-[0.17em] text-gold uppercase">{label}</dt><dd className="mt-2 font-display text-sm leading-6 text-foreground">{value}</dd></div>)}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="section-shell py-20 md:py-24">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { icon: Code2, title: "Original playable world", text: "The website draws directly from the game's source: its maps, combat logic, character art, music, examinations, and story." },
            { icon: BookOpen, title: "An official companion", text: "The Game Codex collects the narrative and mechanics into a searchable archive for players and curious visitors." },
            { icon: Music2, title: "Music & sound", text: "Sea of Sorrow · Graduation · OpenGameArt contributors (CC0), alongside the original boss-fight themes." },
          ].map((item, index) => <Reveal key={item.title} delay={index * 80}><article className="border-l border-input pl-6"><item.icon className="text-gold" size={24} /><h2 className="mt-5 text-xl text-foreground">{item.title}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p></article></Reveal>)}
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-border py-20 text-center md:py-28">
        <img src={media.loading} alt="" className="absolute inset-0 size-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-background/65" />
        <Reveal className="section-shell relative">
          <Users className="mx-auto text-gold" size={25} />
          <h2 className="mx-auto mt-5 max-w-3xl text-3xl leading-tight text-on-dark sm:text-5xl">Thank you for entering our world.</h2>
          <p className="mt-5 text-sm text-parchment/75">The department is waiting. Your record is still unwritten.</p>
          <Link to="/story" className="btn-secondary mt-8">Begin with the story <ArrowRight size={14} /></Link>
        </Reveal>
      </section>
    </>
  );
}
