import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/content/projects";
import type { Dictionary } from "@/app/[locale]/dictionaries";

export function ProjectsSection({ dict }: { dict: Dictionary }) {
  return (
    <section id="projects" className="scroll-mt-20 border-b border-border/60">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="03"
            title={dict.projects.title}
            subtitle={dict.projects.subtitle}
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.key} delay={0.05 * (index + 1)}>
              <ProjectCard project={project} dict={dict} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
