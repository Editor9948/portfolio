import { ArrowRight, Download, Github, Twitter, Mail } from "lucide-react";
import { Button } from "@/components/ui/button.jsx";
import heroBg from "@/assets/hero-bg.jpg";
import Typewriter from "./Typewriter.jsx";
import ParticleBackground from "./ParticleBackground.jsx";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-hero"
    >
      <img
        src={heroBg}
        alt=""
        aria-hidden="true"
        width={1920}
        height={1088}
        className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-screen"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />

      <ParticleBackground />

      <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-float" />
      <div className="absolute bottom-0 right-0 h-[30rem] w-[30rem] rounded-full bg-accent/20 blur-3xl animate-float [animation-delay:1.5s]" />

      <div className="container relative z-10 py-32">
        <div className="max-w-3xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm animate-fade-in">
            <span className="h-2 w-2 rounded-full bg-primary animate-glow" />
            Available for new projects
          </p>

          <h1 className="mb-6 text-5xl font-bold tracking-tight leading-[1.05] md:text-7xl animate-fade-in-up">
            Hi, I&apos;m Oladapo <br />
            <Typewriter
              words={[
                "Software Developer",
                "Tech Instructor",
                "Problem Solver",
              ]}
            />
          </h1>

          <p className="mb-10 max-w-2xl text-lg text-muted-foreground md:text-xl animate-fade-in-up [animation-delay:120ms] opacity-0">
            I craft fast, accessible, and beautifully designed web applications.
            Specialized in React, TypeScript, and modern cloud architectures.
          </p>

          <div className="mb-12 flex flex-wrap gap-4 animate-fade-in-up [animation-delay:240ms] opacity-0">
            <Button asChild variant="hero" size="lg">
              <a href="#projects">
                View My Work <ArrowRight className="ml-1" size={18} />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#contact">Get In Touch</a>
            </Button>
            <Button asChild variant="ghost" size="lg">
              <a href="/Oladapo_Resume.pdf" target="_blank" rel="noreferrer" download="Oladapo_Resume.pdf">
                <Download size={18} className="mr-1" /> Download CV
              </a>
            </Button>
          </div>

          <div className="flex items-center gap-5 animate-fade-in-up [animation-delay:360ms] opacity-0">
            {[
              { icon: Github, href: "https://github.com/Editor9948", label: "GitHub" },
              { icon: Twitter, href: "https://x.com/EditorOladapo", label: "Twitter" },
              { icon: Mail, href: "mailto:olotuoladapoayomide@gmail.com", label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/50 text-muted-foreground backdrop-blur-sm transition-smooth hover:border-primary hover:text-foreground hover:shadow-glow"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
