import { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button.jsx";
import { Input } from "@/components/ui/input.jsx";
import { Textarea } from "@/components/ui/textarea.jsx";
import { Label } from "@/components/ui/label.jsx";
import { toast } from "@/components/ui/sonner.jsx";
import { useReveal } from "@/hooks/use-reveal";

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const ref = useReveal();

  const onSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;

    setTimeout(() => {
      setLoading(false);
      form.reset();
      toast.success("Message sent! I'll get back to you soon.");
    }, 800);
  };

  return (
    <section id="contact" className="bg-card/30 py-24 md:py-32">
      <div
        ref={ref}
        className="container grid items-start gap-12 reveal-on-scroll md:grid-cols-2"
      >
        <div>
          <p className="mb-3 text-sm uppercase tracking-widest text-primary">
            Contact
          </p>
          <h2 className="mb-6 text-4xl font-bold md:text-5xl">
            Let&apos;s build something <span className="text-gradient">amazing</span>
          </h2>
          <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
            Got a project in mind or just want to chat? Drop me a message. I
            usually reply within 24 hours.
          </p>

          <ul className="space-y-4">
            <li className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-primary shadow-elegant">
                <Mail size={18} className="text-primary-foreground" />
              </span>
              <div>
                <div className="text-sm text-muted-foreground">Email</div>
                <a
                  href="mailto:olotuoladapoayomide@gmail.com"
                  className="font-medium transition-smooth hover:text-primary"
                >
                  hello@oladapo.dev
                </a>
              </div>
            </li>
            <li className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-primary shadow-elegant">
                <MapPin size={18} className="text-primary-foreground" />
              </span>
              <div>
                <div className="text-sm text-muted-foreground">Location</div>
                <div className="font-medium">Remote worldwide</div>
              </div>
            </li>
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          className="space-y-5 rounded-2xl border border-border bg-gradient-card p-8 shadow-elegant backdrop-blur-sm"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" required placeholder="John Doe" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email" 
                type="email"
                required
                placeholder="john@company.com"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              name="subject"
              required
              placeholder="Project inquiry"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Tell me about your project..."
            />
          </div>
          <Button
            type="submit"
            variant="hero"
            size="lg"
            disabled={loading}
            className="w-full"
          >
            {loading ? (
              "Sending..."
            ) : (
              <>
                Send Message <Send className="ml-1" size={16} />
              </>
            )}
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
