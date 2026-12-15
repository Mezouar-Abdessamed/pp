import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-visible={visible} className={cn("reveal", className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function RuneDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3 text-gold", className)} aria-hidden="true">
      <span className="h-px w-10 bg-border" />
      <span className="text-xs">✦</span>
      <span className="h-px w-10 bg-border" />
    </div>
  );
}

export function SectionHeading({ eyebrow, title, description, align = "left" }: { eyebrow: string; title: string; description?: string; align?: "left" | "center" }) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-4 text-3xl leading-tight font-medium text-foreground sm:text-4xl lg:text-5xl">{title}</h2>
      {description && <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">{description}</p>}
      <RuneDivider className={cn("mt-6", align === "center" && "justify-center")} />
    </div>
  );
}

export function PageHero({ eyebrow, title, description, image, children }: { eyebrow: string; title: string; description: string; image?: string; children?: ReactNode }) {
  return (
    <section className="relative flex min-h-[66vh] items-end overflow-hidden border-b border-border pt-32 pb-16 sm:pb-20">
      {image && (
        <div className="absolute inset-0" aria-hidden="true">
          <img src={image} alt="" className="hero-breathe size-full object-cover opacity-65" />
          <div className="hero-shade absolute inset-0" />
        </div>
      )}
      <div className="section-shell relative z-10">
        <div className="max-w-4xl">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="mt-5 text-4xl leading-[1.08] font-medium text-on-dark sm:text-6xl lg:text-7xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-parchment/80 sm:text-base">{description}</p>
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}

type ChapterPath = "/" | "/story" | "/characters" | "/abilities" | "/bestiary" | "/world" | "/gameplay" | "/gallery" | "/about" | "/codex";

export function NextChapter({ to, label, title }: { to: ChapterPath; label: string; title: string }) {
  return (
    <section className="border-t border-border bg-secondary/25">
      <Link to={to} className="section-shell group flex items-center justify-between gap-5 py-12 sm:py-16">
        <div>
          <span className="eyebrow">{label}</span>
          <h2 className="mt-3 text-2xl text-foreground transition-colors group-hover:text-gold sm:text-4xl">{title}</h2>
        </div>
        <span className="flex size-12 shrink-0 items-center justify-center border border-input text-gold transition-all group-hover:translate-x-1 group-hover:border-gold sm:size-16">
          <ArrowRight className="size-5 sm:size-7" aria-hidden="true" />
        </span>
      </Link>
    </section>
  );
}

export function StatBlock({ value, label, detail }: { value: string; label: string; detail?: string }) {
  return (
    <div className="border-l border-input pl-4">
      <strong className="block font-display text-2xl font-medium text-gold sm:text-3xl">{value}</strong>
      <span className="mt-1 block text-[10px] font-bold tracking-[0.17em] text-foreground uppercase">{label}</span>
      {detail && <span className="mt-1 block text-xs leading-5 text-muted-foreground">{detail}</span>}
    </div>
  );
}
