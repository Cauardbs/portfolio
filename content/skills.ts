export type SkillGroupKey = "frontend" | "backend" | "tools";

export type SkillGroup = {
  key: SkillGroupKey;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    key: "frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "shadcn/ui",
      "Design Responsivo",
    ],
  },
  {
    key: "backend",
    items: [
      "Java 17",
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "APIs REST",
      "SQL",
      "Supabase",
      "PostgreSQL",
    ],
  },
  {
    key: "tools",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Vercel",
      "Scrum",
      "Kanban",
      "Clean Code",
      "Design Patterns",
    ],
  },
];
