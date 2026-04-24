import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import type { Dictionary } from "@/app/[locale]/dictionaries";

export function AboutSection({ dict }: { dict: Dictionary }) {
  return (
    <section id="about" className="scroll-mt-20 border-b border-border/60">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="01"
            title={dict.about.title}
          />
        </Reveal>
        <Reveal delay={0.05}>
          <div className="relative rounded-2xl border border-border/60 bg-card/40 p-6 shadow-sm backdrop-blur-sm sm:p-8">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
            <div className="space-y-5 text-base leading-relaxed text-foreground/80 sm:text-lg">
              <p>{dict.about.p1}</p>
              <p>{dict.about.p2}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
