import { useReveal } from "@/hooks/use-reveal";
import myImage from "@/assets/myimage.png";

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "10+", label: "Projects Shipped" },
  { value: "6+", label: "Happy Clients" },
  { value: "9", label: "Open Source Repos" },
];

const About = () => {
  const ref = useReveal();

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div
        ref={ref}
        className="container grid items-center gap-12 reveal-on-scroll lg:grid-cols-12"
      >
        <div className="relative lg:col-span-5">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-primary blur-2xl opacity-30 transition-smooth" />
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-elegant">
            <div
              className="flex aspect-[4/5] flex-col justify-between p-6 sm:p-8"
              style={{
                backgroundImage:
                  "radial-gradient(circle at top, hsl(var(--primary) / 0.18), transparent 40%), linear-gradient(180deg, hsl(var(--card) / 0.95), hsl(var(--background) / 0.98))",
              }}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-primary/30 px-3 py-1 text-[0.65rem] uppercase tracking-[0.35em] text-primary">
                  Profile
                </span>
                <span className="h-3 w-3 rounded-full bg-primary shadow-glow" />
              </div>

              <div className="space-y-6">
                <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-[2rem] border border-white/10 bg-gradient-to-br from-primary/20 via-background to-accent/20 shadow-glow overflow-hidden">
                  <img src={myImage} alt="Oladapo" className="h-full w-full object-cover" />
                </div>
                <div className="text-center">
                  <p className="text-2xl font-semibold">Oladapo A.O.</p>
                  <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
                    Full-stack Developer
                  </p>
                </div>
              </div>

              <p className="text-sm text-muted-foreground">
                We have the ability to make software that enriches lives and creates opportunities.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="mb-3 text-sm uppercase tracking-widest text-primary">
            About Me
          </p>
          <h2 className="mb-6 text-4xl font-bold md:text-5xl">
            Building thoughtful <span className="text-gradient">digital products</span>
          </h2>
          <p className="mb-4 text-lg leading-relaxed text-muted-foreground">
           I am a dedicated Software Developer with over three years of hands-on experience in designing 
           and building scalable applications. Alongside my development work, I serve as a Tech Instructor, 
           mentoring and training aspiring developers in modern technologies. 
           I hold a Bachelor of Science (B.Sc.) in Computer Science, which provides 
           a strong academic foundation for my practical expertise.
          </p>
          <p className="mb-8 leading-relaxed text-muted-foreground">
            When I am not coding, you will find me contributing to open source,
            writing technical articles, or exploring new ideas for products that
            make everyday work easier.
          </p>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-border bg-gradient-card p-4 backdrop-blur-sm transition-smooth hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow"
              >
                <div className="mb-1 text-2xl font-bold text-gradient md:text-3xl">
                  {s.value}
                </div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
