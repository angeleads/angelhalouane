"use client";

import { useState } from "react";
import { Github, Linkedin, Menu, X } from "lucide-react";
import ThemeToggle from "@/components/theme-toggle";
import { AngelLogo } from "@/components/ui/angel-logo";

interface HeaderProps {
  activeSection: string;
  scrollToSection: (sectionId: string) => void;
}

const SECTIONS = [
  "about",
  "skills",
  "experience",
  "education",
  "projects",
  "contact",
];

export default function Header({
  activeSection,
  scrollToSection,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (section: string) => {
    setMobileOpen(false);
    scrollToSection(section);
  };

  return (
    <header className="sticky top-0 z-50 bg-cream/90 dark:bg-cream/95 backdrop-blur-sm border-b border-brown-light/20 transition-colors duration-300">
      <div className="container mx-auto px-4 max-w-5xl py-3.5 flex justify-between items-center">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <AngelLogo size="sm" />
          <span className="font-display font-semibold text-base text-brown-dark group-hover:text-green-primary transition-colors">
            Angel Halouane
          </span>
        </button>

        <nav className="hidden md:flex">
          <ul className="flex gap-6">
            {SECTIONS.map((section) => (
              <li key={section}>
                <button
                  onClick={() => handleNav(section)}
                  className={`text-sm capitalize transition-colors relative py-1 ${
                    activeSection === section
                      ? "text-green-primary font-medium"
                      : "text-brown-medium hover:text-green-primary"
                  }`}
                >
                  {section}
                  {activeSection === section && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-primary rounded-full" />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="https://github.com/angeleads"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brown-medium hover:text-green-primary transition-colors"
            aria-label="GitHub"
          >
            <Github size={19} />
          </a>
          <a
            href="https://www.linkedin.com/in/angel-amelia-halouane/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brown-medium hover:text-green-primary transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={19} />
          </a>
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden text-brown-dark hover:text-green-primary transition-colors"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-brown-light/20 bg-cream px-4 py-3">
          <ul className="flex flex-wrap gap-4">
            {SECTIONS.map((section) => (
              <li key={section}>
                <button
                  onClick={() => handleNav(section)}
                  className={`text-sm capitalize ${
                    activeSection === section
                      ? "text-green-primary font-medium"
                      : "text-brown-medium"
                  }`}
                >
                  {section}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
