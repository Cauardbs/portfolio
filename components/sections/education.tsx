import { GraduationCap } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import type { Dictionary } from "@/app/[locale]/dictionaries";

export function EducationSection({ dict }: { dict: Dictionary }) {
  const { fiap } = dict.education;

  return (
    <section
      id="education"
      className="scroll-mt-20 border-b border-border/60"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="05"
            title={dict.education.title}
            subtitle={dict.education.subtitle}
          />
        </Reveal>

        <Reveal delay={0.05}>
          <article className="group flex flex-col gap-5 rounded-2xl border border-border/60 bg-card/40 p-6 backdrop-blur-sm sm:flex-row sm:items-start sm:gap-8 sm:p-8">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-border/60 bg-background text-primary">
              <GraduationCap className="size-5" aria-hidden />
            </span>
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
                  {fiap.degree}
                </h3>
                <span className="font-mono text-xs uppercase tracking-wider text-primary">
                  {fiap.period}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                {fiap.institution}
              </p>
              <p className="text-sm leading-relaxed text-foreground/80 sm:text-base">
                {fiap.description}
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
