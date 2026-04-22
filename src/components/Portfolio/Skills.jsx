import { Code2, Database, Cloud, Palette, Smartphone, Cpu } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

const skills = [
  {
    icon: Code2,
    title: "Frontend",
    items: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Vite"],
  },
  {
    icon: Database,
    title: "Backend",
    items: ["Node.js", "Python", "PostgreSQL", "GraphQL", "Redis"],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    items: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform"],
  },
  {
    icon: Palette,
    title: "Design",
    items: ["Figma", "UI/UX", "Design Systems", "Motion", "Prototyping"],
  },
  {
    icon: Smartphone,
    title: "Mobile",
    items: ["React Native", "Expo", "PWA", "Responsive Design"],
  },
  {
    icon: Cpu,
    title: "AI & Tools",
    items: ["OpenAI API", "LangChain", "Vector DBs", "Git", "Linux"],
  },
];

const Skills = () => {
  const ref = useReveal();
  return (
    <section id="skills" className="py-24 md:py-32 bg-card/30">
      <div ref={ref} className="container reveal-on-scroll">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm uppercase tracking-widest text-primary mb-3">Skills</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-gradient">Tech Stack</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Tools and technologies I use to bring ideas to life.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map(({ icon: Icon, title, items }) => (
            <div
              key={title}
              className="group p-6 rounded-2xl border border-border bg-gradient-card backdrop-blur-sm hover:border-primary/50 hover:-translate-y-1 hover:shadow-glow transition-smooth"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-5 shadow-elegant group-hover:shadow-glow transition-smooth">
                <Icon className="text-primary-foreground" size={22} />
              </div>
              <h3 className="text-xl font-semibold mb-3">{title}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground border border-border"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;