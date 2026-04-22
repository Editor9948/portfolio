import { ArrowUpRight, Github } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

const projects = [
  {
    title: "E-Learning Web-App",
    description:
      "A full-stack e-learning platform built with React and Node.js featuring user authentication, course management, and payment integration.",
    tags: ["React", "Node.js", "MongoDB", "Express", "PayStack"],
    demo: "https://www.hannacode.com",
    code: "#",
  },
  {
    title: "HannaCode Mobile-App",
    description:
      "End-to-end encrypted team chat with threads, voice rooms, and AI summaries.",
    tags: ["React-Native", "WebRTC", "Node.js", "Mongodb"],
    demo: "#",
    code: "#",
  },
  {
    title: "Orbit Commerce",
    description:
      "Headless commerce platform powering 100+ stores with sub-second checkout.",
    tags: ["Remix", "GraphQL", "Stripe", "AWS"],
    demo: "#",
    code: "#",
  },
  {
    title: "Hanna AI",
    description:
      "AI writing assistant integrated into HannaCode for code-assistant.",
    tags: ["React", "LangChain", "OpenAI", "Node.js"],
    demo: "#",
    code: "#",
  },
];

const Projects = () => {
  const ref = useReveal();
  return (
    <section id="projects" className="py-24 md:py-32">
      <div ref={ref} className="container reveal-on-scroll">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div>
            <p className="text-sm uppercase tracking-widest text-primary mb-3">Projects</p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Selected <span className="text-gradient">Work</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            A curated collection of products I've designed and built from idea to launch.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <article
              key={p.title}
              className="group relative p-8 rounded-2xl border border-border bg-gradient-card backdrop-blur-sm overflow-hidden hover:border-primary/50 transition-smooth"
            >
              <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-smooth" />

              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-semibold">{p.title}</h3>
                  <a
                    href={p.demo}
                    aria-label={`Open ${p.title}`}
                    className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground group-hover:text-primary group-hover:border-primary group-hover:rotate-45 transition-smooth"
                  >
                    <ArrowUpRight size={18} />
                  </a>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground border border-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 text-sm">
                  <a
                    href={p.demo}
                    className="inline-flex items-center gap-1.5 text-foreground hover:text-primary transition-smooth"
                  >
                    Live Demo <ArrowUpRight size={14} />
                  </a>
                  <a
                    href={p.code}
                    className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-smooth"
                  >
                    <Github size={14} /> Source
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;