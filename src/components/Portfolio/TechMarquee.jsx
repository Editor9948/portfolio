import React from "react";

const techs = [
  "React",
  "TypeScript",
  "Next.js",
  "Node.js",
  "Vite",
  "Tailwind CSS",
  "PostgreSQL",
  "Docker",
  "Python",
  "Figma",
  "Git",
  "Redis",
  { name: "React", slug: "react" },
  { name: "TypeScript", slug: "typescript" },
  { name: "Next.js", slug: "nextdotjs" },
  { name: "Node.js", slug: "nodedotjs" },
  { name: "Vite", slug: "vite" },
  { name: "Tailwind CSS", slug: "tailwindcss" },
  { name: "PostgreSQL", slug: "postgresql" },
  { name: "Docker", slug: "docker" },
  { name: "Python", slug: "python" },
  { name: "Figma", slug: "figma" },
  { name: "Git", slug: "git" },
  { name: "Redis", slug: "redis" },
];

const TechMarquee = () => {
  return (
    <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
      {techs.map((tech, index) => {
        const t = typeof tech === "string"
          ? { name: tech, slug: tech.toLowerCase().replace(/\s+/g, "").replace(/\./g, "dot") }
          : tech;

        return (
          <div
            key={`${t.slug}-${index}`}
            className="flex shrink-0 items-center gap-3 rounded-full border border-border bg-card/60 px-4 py-2 text-muted-foreground transition-smooth hover:border-primary/40 hover:text-primary"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background/80 p-1.5">
              <img
                src={`https://cdn.simpleicons.org/${t.slug}/9ca3af`}
                alt={t.name}
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="whitespace-nowrap text-sm font-medium tracking-wide">{t.name}</span>
          </div>
        );
      })}
    </div>
  );
};

export default TechMarquee;