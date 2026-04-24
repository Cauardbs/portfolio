import { Mail } from "lucide-react";
import type { ComponentType, SVGProps } from "react";

import {
  GithubIcon,
  LinkedinIcon,
  WhatsappIcon,
} from "@/components/brand-icons";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import type { Dictionary } from "@/app/[locale]/dictionaries";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

type ContactLink = {
  key: "email" | "whatsapp" | "github" | "linkedin";
  href: string;
  value: string;
  Icon: Icon;
  external: boolean;
};

const links: ContactLink[] = [
  {
    key: "email",
    href: "mailto:cauardbs@gmail.com",
    value: "cauardbs@gmail.com",
    Icon: Mail,
    external: false,
  },
  {
    key: "whatsapp",
    href: "https://wa.me/5581992775693",
    value: "+55 (81) 99277-5693",
    Icon: WhatsappIcon,
    external: true,
  },
  {
    key: "github",
    href: "https://github.com/Cauardbs",
    value: "github.com/Cauardbs",
    Icon: GithubIcon,
    external: true,
  },
  {
    key: "linkedin",
    href: "https://www.linkedin.com/in/cauã-rodrigues-b350bb263/",
    value: "linkedin.com/in/cauã-rodrigues",
    Icon: LinkedinIcon,
    external: true,
  },
];

export function ContactSection({ dict }: { dict: Dictionary }) {
  return (
    <section id="contact" className="scroll-mt-20">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="06"
            title={dict.contact.title}
            subtitle={dict.contact.intro}
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-5">
          <Reveal delay={0.05} className="md:col-span-3">
            <div className="rounded-2xl border border-border/60 bg-card/40 p-6 backdrop-blur-sm sm:p-8">
              <ContactForm dict={dict} />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-2">
            <div className="flex h-full flex-col gap-3">
              {links.map(({ key, href, value, Icon, external }) => (
                <a
                  key={key}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 rounded-xl border border-border/60 bg-card/40 p-4 backdrop-blur-sm transition-colors hover:border-primary/40 hover:bg-card/70"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-background text-primary transition-colors group-hover:border-primary/40">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="text-[0.65rem] font-mono uppercase tracking-[0.2em] text-muted-foreground">
                      {dict.contact.links[key]}
                    </span>
                    <span className="truncate text-sm text-foreground">
                      {value}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
