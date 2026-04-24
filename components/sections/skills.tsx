import { Code2, Server, Wrench } from "lucide-react";
import type { ComponentType, SVGProps } from "react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { skillGroups, type SkillGroupKey } from "@/content/skills";
import type { Dictionary } from "@/app/[locale]/dictionaries";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const icons: Record<SkillGroupKey, Icon> = {
  frontend: Code2,
  backend: Server,
  tools: Wrench,
};

export function SkillsSection({ dict }: { dict: Dictionary }) {
  return (
    <section id="skills" className="scroll-mt-20 border-b border-border/60">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="02"
            title={dict.skills.title}
            subtitle={dict.skills.subtitle}
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.key];
            return (
              <Reveal
                key={group.key}
                delay={0.05 * (index + 1)}
                className="group relative flex h-full flex-col gap-5 rounded-2xl border border-border/60 bg-card/40 p-6 backdrop-blur-sm transition-colors hover:border-primary/40"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-lg border border-border/60 bg-background text-primary">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                    {dict.skills[group.key]}
                  </h3>
                </div>
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="inline-flex h-7 items-center rounded-md border border-border/60 bg-background/60 px-2.5 text-xs text-foreground/80"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
