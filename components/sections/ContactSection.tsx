"use client";

import { useState } from "react";
import {
  Mail,
  MapPin,
  Copy,
  Check,
  Github,
  Linkedin,
  FileText,
  ArrowUpRight,
} from "lucide-react";
import AnimatedSection from "@/components/animated-section";
import { SleepingCat } from "@/components/ui/sleeping-cat";

const EMAIL = "halouane.angel@epitech.eu";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-14 flex items-center gap-3">
              <span className="h-5 w-5 rounded-full bg-green-primary" />
              Get In Touch
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={80} direction="scale">
            <div className="clean-card rounded-3xl p-8 md:p-12 relative">
              {/* Her Tabby Cat sleeping right on the top-right edge of the card! */}
              <SleepingCat className="absolute -top-[53px] right-5 md:right-12 z-20" />

              {/* Inner clipped container for soft corner auras */}
              <div
                className="pointer-events-none absolute inset-0 rounded-3xl overflow-hidden"
                aria-hidden="true"
              >
                <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-green-light/25 blur-3xl" />
                <div className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-pink-light/30 blur-3xl" />
              </div>

              <div className="relative z-10 max-w-2xl">
                <h3 className="text-2xl md:text-3xl font-bold mb-3">
                  Let&apos;s connect!
                </h3>
                <p className="text-brown-medium text-lg leading-relaxed mb-8">
                  Whether you want to chat about a project, talk web and mobile
                  development, or just say hi, my inbox is always open.
                </p>

                {/* Primary CTA + One-Click Copy Email */}
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 text-cream rounded-3xl font-medium bg-green-primary hover:bg-green-dark transition-all spring-pop shadow-[0_6px_20px_-6px_hsla(var(--green-primary),0.45)] group/mail"
                  >
                    <Mail
                      size={18}
                      className="transition-transform duration-300 group-hover/mail:-rotate-12 group-hover/mail:scale-110"
                    />
                    Say Hello
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-3xl border border-brown-light/40 bg-cream/70 hover:border-green-primary/60 hover:bg-green-light/15 text-brown-dark text-sm font-medium transition-all spring-pop"
                    aria-label="Copy email address"
                  >
                    <span className="text-brown-medium">{EMAIL}</span>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium transition-colors ${
                        copied
                          ? "bg-green-primary text-cream"
                          : "bg-brown-light/20 text-brown-dark"
                      }`}
                    >
                      {copied ? (
                        <>
                          <Check size={12} />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy size={12} />
                          Copy
                        </>
                      )}
                    </span>
                  </button>
                </div>

                {/* Bottom Bar: Location & Direct Social / CV Links */}
                <div className="mt-10 pt-6 border-t border-brown-light/25 flex flex-wrap items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-2 text-sm text-brown-medium">
                    <span className="h-8 w-8 rounded-full bg-green-light/30 flex items-center justify-center text-green-primary">
                      <MapPin size={15} />
                    </span>
                    <span>Barcelona, Spain</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href="https://www.linkedin.com/in/angel-amelia-halouane/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium bg-brown-light/15 hover:bg-green-light/30 text-brown-dark hover:text-green-primary transition-all spring-pop group/link"
                    >
                      <Linkedin size={15} />
                      <span>LinkedIn</span>
                      <ArrowUpRight
                        size={13}
                        className="opacity-60 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      />
                    </a>

                    <a
                      href="https://github.com/angeleads"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium bg-brown-light/15 hover:bg-green-light/30 text-brown-dark hover:text-green-primary transition-all spring-pop group/link"
                    >
                      <Github size={15} />
                      <span>GitHub</span>
                      <ArrowUpRight
                        size={13}
                        className="opacity-60 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      />
                    </a>

                    <a
                      href="/Angel Halouane CV Junior Full Stack Developer.pdf"
                      download="Angel_Halouane_CV.pdf"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium bg-brown-light/15 hover:bg-green-light/30 text-brown-dark hover:text-green-primary transition-all spring-pop"
                    >
                      <FileText size={15} />
                      <span>Resume / CV</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
