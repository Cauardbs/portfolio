import { ArrowDown, Mail, MapPin } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/app/[locale]/dictionaries";

export function HeroSection({ dict }: { dict: Dictionary }) {
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden border-b border-border/60"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl dark:bg-primary/15" />
      </div>

      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
        <Reveal className="flex items-center gap-2 text-xs">
          <span
            aria-hidden
            className="relative flex h-2.5 w-2.5"
          >
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
          </span>
          <span className="font-mono uppercase tracking-[0.2em] text-muted-foreground">
            {dict.hero.available}
          </span>
        </Reveal>

        <Reveal delay={0.05} className="flex flex-col gap-4">
          <h1 className="text-5xl font-semibold tracking-tight text-balance sm:text-6xl md:text-7xl lg:text-8xl">
            {dict.hero.name}
          </h1>
          <p className="font-mono text-sm text-muted-foreground sm:text-base">
            <span className="text-primary">{"> "}</span>
            {dict.hero.title}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="max-w-2xl text-lg leading-relaxed text-foreground/80 sm:text-xl">
            {dict.hero.pitch}
          </p>
        </Reveal>

        <Reveal
          delay={0.15}
          className="flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <a
            href="#projects"
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "h-11 gap-2 px-5 text-sm"
            )}
          >
            {dict.hero.ctaProjects}
            <ArrowDown className="size-4" aria-hidden />
          </a>
          <a
            href="#contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 gap-2 px-5 text-sm"
            )}
          >
            <Mail className="size-4" aria-hidden />
            {dict.hero.ctaContact}
          </a>
        </Reveal>

        <Reveal
          delay={0.2}
          className="flex items-center gap-2 text-xs text-muted-foreground"
        >
          <MapPin className="size-3.5" aria-hidden />
          <span>{dict.hero.location}</span>
        </Reveal>
      </div>
    </section>
  );
}
