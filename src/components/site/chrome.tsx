import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { BookOpen, Menu, X } from "lucide-react";
import { media } from "@/lib/media";
import { cn } from "@/lib/utils";

const navigation = [
  { to: "/story", label: "Story" },
  { to: "/characters", label: "Characters" },
  { to: "/bestiary", label: "Bestiary" },
  { to: "/world", label: "World" },
  { to: "/gameplay", label: "Gameplay" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="section-shell flex h-[76px] items-center justify-between gap-5">
        <Link to="/" aria-label="Pass or Perish home" className="relative z-10 shrink-0">
          <img src={media.logo} alt="Pass or Perish" className="h-11 w-auto sm:h-12" />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:flex">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="relative py-2 text-[10px] font-bold tracking-[0.15em] text-muted-foreground uppercase transition-colors hover:text-gold [&.active]:text-gold"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/codex" className="btn-secondary hidden !min-h-10 !px-4 !py-2 sm:inline-flex">
            <BookOpen size={15} aria-hidden="true" />
            Open Codex
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}
            className="inline-flex size-11 items-center justify-center border border-border bg-card text-gold xl:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={cn(
          "absolute inset-x-0 top-full max-h-[calc(100dvh-76px)] overflow-y-auto border-b border-border bg-popover transition-all xl:hidden",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0",
        )}
      >
        <nav aria-label="Mobile navigation" className="section-shell grid gap-1 py-5">
          <Link to="/" className="border-b border-border px-3 py-3 font-display text-lg text-gold">Home</Link>
          {navigation.map((item, index) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex items-center justify-between border-b border-border px-3 py-3 font-display text-lg text-foreground transition-colors hover:text-gold [&.active]:text-gold"
            >
              {item.label}
              <span className="font-body text-[10px] tracking-widest text-muted-foreground">0{index + 1}</span>
            </Link>
          ))}
          <Link to="/abilities" className="border-b border-border px-3 py-3 font-display text-lg text-foreground [&.active]:text-gold">Abilities & Skills</Link>
          <Link to="/codex" className="btn-primary mt-4"><BookOpen size={16} /> Search the Codex</Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border bg-night">
      <div className="section-shell grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr] md:py-16">
        <div>
          <img src={media.logo} alt="Pass or Perish" className="h-20 w-auto" />
          <p className="mt-4 max-w-sm text-xs leading-6 text-muted-foreground">
            A 2D fantasy RPG of cursed examinations, erased students, and the strength to choose knowledge over fear.
          </p>
          <p className="mt-5 text-[10px] font-bold tracking-[0.18em] text-gold uppercase">University Hassiba Ben Bouali · UHBC</p>
        </div>
        <div>
          <p className="eyebrow">Explore</p>
          <div className="mt-5 grid gap-2 text-sm text-muted-foreground">
            <Link to="/story" className="hover:text-gold">Story & Lore</Link>
            <Link to="/characters" className="hover:text-gold">Characters</Link>
            <Link to="/bestiary" className="hover:text-gold">Enemies & Bosses</Link>
            <Link to="/world" className="hover:text-gold">World & Locations</Link>
          </div>
        </div>
        <div>
          <p className="eyebrow">Archives</p>
          <div className="mt-5 grid gap-2 text-sm text-muted-foreground">
            <Link to="/abilities" className="hover:text-gold">Abilities & Skills</Link>
            <Link to="/gameplay" className="hover:text-gold">Gameplay Guide</Link>
            <Link to="/gallery" className="hover:text-gold">Gallery</Link>
            <Link to="/about" className="hover:text-gold">Development Team</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="section-shell flex flex-col gap-2 py-5 text-[10px] tracking-wider text-muted-foreground uppercase sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 PASS OR PERISH Team</span>
          <span>Every answer has a price.</span>
        </div>
      </div>
    </footer>
  );
}
