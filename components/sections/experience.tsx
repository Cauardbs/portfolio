import { Briefcase, MapPin } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import type { Dictionary } from "@/app/[locale]/dictionaries";

export function ExperienceSection({ dict }: { dict: Dictionary }) {
  const { freelance } = dict.experience;
  const bullets = [freelance.b1, freelance.b2, freelance.b3, freelance.b4];

  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-border/60"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="04"
            title={dict.experience.title}
            subtitle={dict.experience.subtitle}
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="relative pl-8 sm:pl-10">
            <span
              aria-hidden
              className="absolute left-3 top-2 h-full w-px bg-gradient-to-b from-primary/60 via-border to-transparent sm:left-4"
            />
            <span
              aria-hidden
              className="absolute left-2 top-1 flex size-3 items-center justify-center rounded-full border border-primary bg-background sm:left-3"
            >
              <span className="size-1.5 rounded-full bg-primary" />
            </span>

            <article className="rounded-2xl border border-border/60 bg-card/40 p-6 backdrop-blur-sm sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="flex size-10 items-center justify-center rounded-lg border border-border/60 bg-background text-primary">
                    <Briefcase className="size-4" aria-hidden />
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
                      {freelance.role}
                    </h3>
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <span className="font-mono uppercase tracking-wider">
                        {freelance.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="size-3" aria-hidden />
                        {freelance.location}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <ul className="mt-6 grid gap-3 text-sm leading-relaxed text-foreground/80 sm:text-base">
                {bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-2 inline-block h-1 w-4 shrink-0 rounded-full bg-primary/60"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
