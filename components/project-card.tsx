import { ArrowUpRight, Code2, ExternalLink, Lock } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Project } from "@/content/projects";
import type { Dictionary } from "@/app/[locale]/dictionaries";

type ProjectCardProps = {
  project: Project;
  dict: Dictionary;
};

export function ProjectCard({ project, dict }: ProjectCardProps) {
  const projectDict = dict.projects[project.key];
  const categoryLabel =
    project.categoryTone === "production"
      ? dict.projects.inProduction
      : dict.projects.academic;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card/40 backdrop-blur-sm transition-colors hover:border-primary/40">
      <div
        className={cn(
          "relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden",
          project.accentClass
        )}
      >
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_50%)]"
        />
        <div className="absolute top-4 left-4 flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/25" />
          <span className="size-2.5 rounded-full bg-white/25" />
          <span className="size-2.5 rounded-full bg-white/25" />
        </div>
        <div className="absolute top-4 right-4">
          <span className="rounded-full border border-white/20 bg-black/30 px-2.5 py-0.5 text-[0.65rem] font-medium uppercase tracking-wider text-white backdrop-blur-sm">
            {categoryLabel}
          </span>
        </div>
        <div className="relative flex flex-col items-center gap-2 text-center">
          <span className="font-mono text-6xl font-bold tracking-tight text-white drop-shadow-sm sm:text-7xl">
            {project.monogram}
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-white/70">
            {projectDict.name}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {projectDict.category}
          </span>
          <h3 className="text-2xl font-semibold tracking-tight">
            {projectDict.name}
          </h3>
          <p className="text-base leading-relaxed text-foreground/80">
            {projectDict.description}
          </p>
        </div>

        <ul className="grid gap-2 text-sm text-foreground/70">
          {[projectDict.b1, projectDict.b2, projectDict.b3, projectDict.b4].map(
            (bullet) => (
              <li key={bullet} className="flex gap-2">
                <span
                  aria-hidden
                  className="mt-2 inline-block h-1 w-4 shrink-0 rounded-full bg-primary/60"
                />
                <span>{bullet}</span>
              </li>
            )
          )}
        </ul>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="inline-flex h-6 items-center rounded-md border border-border/60 bg-background/60 px-2 text-[0.7rem] text-foreground/80"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "default", size: "sm" }),
                "gap-1.5 px-3"
              )}
            >
              <ExternalLink aria-hidden />
              {dict.projects.viewLive}
              <ArrowUpRight aria-hidden className="opacity-60" />
            </a>
          ) : null}

          {project.repoStatus === "public" && project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "gap-1.5 px-3"
              )}
            >
              <Code2 aria-hidden />
              {dict.projects.viewCode}
            </a>
          ) : null}

          {project.repoStatus === "on-request" ? (
            <span
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "pointer-events-none gap-1.5 px-3 text-muted-foreground"
              )}
            >
              <Lock aria-hidden />
              {dict.projects.codeOnRequest}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
