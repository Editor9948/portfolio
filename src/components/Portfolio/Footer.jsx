import { Github, Facebook, Twitter, LucideFacebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-10">
      <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
        <p className="text-sm text-muted-foreground">
          Copyright {new Date().getFullYear()} OladapoAyomide.All rights reserved.
        </p>
        <div className="flex items-center gap-3">
          {[
            { icon: Github, href: "https://github.com/Editor9948", label: "GitHub" },
            { icon: Facebook, href: "https://www.facebook.com/olotu.oladapo", label: "Facebook" },
            { icon: Twitter, href: "https://x.com/EditorOladapo", label: "Twitter" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-smooth hover:border-primary hover:text-primary"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
