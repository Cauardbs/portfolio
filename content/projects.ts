export type ProjectKey = "lumi" | "saude";

export type Project = {
  key: ProjectKey;
  categoryTone: "production" | "academic";
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  repoStatus: "public" | "private" | "on-request";
  accentClass: string;
  monogram: string;
};

export const projects: Project[] = [
  {
    key: "lumi",
    categoryTone: "production",
    stack: [
      "Next.js 14",
      "TypeScript",
      "Supabase",
      "PostgreSQL (RLS)",
      "Tailwind",
      "shadcn/ui",
      "WhatsApp API",
      "Vercel",
    ],
    liveUrl: "https://lumiestetica.com.br",
    repoStatus: "on-request",
    accentClass:
      "bg-[linear-gradient(135deg,oklch(0.866_0.23_130/0.35),oklch(0.7_0.18_180/0.2)_40%,oklch(0.21_0.006_285.885)_100%)]",
    monogram: "L",
  },
  {
    key: "saude",
    categoryTone: "academic",
    stack: [
      "React",
      "JavaScript",
      "Java 17",
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "PostgreSQL",
      "Scrum",
    ],
    repoUrl: "https://github.com/Cauardbs",
    repoStatus: "public",
    accentClass:
      "bg-[linear-gradient(135deg,oklch(0.7_0.15_250/0.35),oklch(0.6_0.2_320/0.18)_40%,oklch(0.21_0.006_285.885)_100%)]",
    monogram: "S+",
  },
];
