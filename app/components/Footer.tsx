"use client";

import { Mail, Heart } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "./Icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border/40 bg-card/15 py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo and Copyright */}
        <div className="flex flex-col items-center md:items-start gap-1 text-center md:text-left select-none">
          <span className="font-mono text-sm font-bold text-primary tracking-wide">
            &lt;Omar Ayad /&gt;
          </span>
          <span className="text-[11px] text-muted-foreground font-mono">
            © {currentYear} Omar Ashraf Ayad. All rights reserved.
          </span>
        </div>

        {/* Developed With Credit */}
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-sans">
          <span>Developed with Omar Ayad</span>
          <span>using Next.js & Tailwind CSS</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
        </div>

        {/* Social Link List */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/omarashrafayad"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg border border-border/50 text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
            aria-label="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/omar-ayad-36884a323/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg border border-border/50 text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="mailto:omar.ayad3040@gmail.com"
            className="p-2 rounded-lg border border-border/50 text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
            aria-label="Email Address"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
