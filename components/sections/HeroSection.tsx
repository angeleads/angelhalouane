"use client";

import type React from "react";
import Image from "next/image";
import { Download } from "lucide-react";
import { Sticker } from "@/components/ui/sticker";
import AnimatedSection from "@/components/animated-section";

interface HeroSectionProps {
  scrollToSection?: (sectionId: string) => void;
}

export default function HeroSection({ scrollToSection }: HeroSectionProps) {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_bottom_left,rgba(121,175,91,0.14),transparent_70%)] dark:bg-[radial-gradient(circle_at_bottom_left,rgba(121,175,91,0.06),transparent_70%)]" />
      <div className="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-8 items-center">
        <AnimatedSection direction="up" className="order-2 md:order-1">
          <div className="flex flex-wrap gap-3 mb-6">
            <div
              style={{ "--rotate": "-3deg", "--delay": "0s" } as React.CSSProperties}
              className="animate-float"
            >
              <Sticker color="green" rotate="left">
                Creative
              </Sticker>
            </div>
            <div
              style={{ "--rotate": "3deg", "--delay": "0.5s" } as React.CSSProperties}
              className="animate-float"
            >
              <Sticker color="pink" rotate="right">
                Inspiring
              </Sticker>
            </div>
            <div
              style={{ "--rotate": "0deg", "--delay": "1s" } as React.CSSProperties}
              className="animate-float"
            >
              <Sticker color="yellow">Challenging</Sticker>
            </div>
            <div
              style={{ "--rotate": "-2deg", "--delay": "1.5s" } as React.CSSProperties}
              className="animate-float"
            >
              <Sticker color="blue" rotate="left">
                Transformative
              </Sticker>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Angel Halouane
          </h1>

          <p className="text-lg text-brown-medium mb-8 max-w-md leading-relaxed">
            EPITECH graduate and Junior Full-Stack Developer at{" "}
            <span className="font-semibold text-green-primary">
              SANNO Health
            </span>
            , building web and mobile applications in Barcelona.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() =>
                scrollToSection
                  ? scrollToSection("contact")
                  : document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-6 py-3 bg-green-primary text-cream rounded-3xl font-medium hover:bg-green-dark transition-all spring-pop shadow-[0_6px_20px_-6px_hsla(var(--green-primary),0.45)]"
            >
              Get in Touch
            </button>
            <a
              href="/Angel Halouane CV Junior Full Stack Developer.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-6 py-3 border border-brown-light/40 rounded-3xl font-medium text-brown-dark hover:bg-brown-light/15 hover:border-green-primary/40 transition-all flex items-center gap-2 spring-pop"
            >
              <Download
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-green-primary"
              />
              Download CV
            </a>
          </div>
        </AnimatedSection>

        <AnimatedSection
          direction="scale"
          delay={120}
          className="order-1 md:order-2 flex justify-center"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 group">
            {/* Soft breathing gradient aura */}
            <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-green-primary via-yellow-primary/40 to-pink-primary/40 opacity-20 blur-xl transition-all duration-700 group-hover:opacity-40 group-hover:scale-105" />

            {/* Slowly rotating dashed orbital ring */}
            <div
              aria-hidden="true"
              className="absolute -inset-2.5 rounded-full border-2 border-dashed border-green-primary/35 animate-spin-slow"
            />

            {/* Floating Sparkle Accents around Portrait */}
            <svg
              aria-hidden="true"
              className="absolute -top-2 right-4 w-5 h-5 text-yellow-primary animate-twinkle"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z" />
            </svg>
            <svg
              aria-hidden="true"
              className="absolute bottom-3 -left-2 w-4 h-4 text-pink-primary animate-twinkle"
              style={{ animationDelay: "1.2s" }}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z" />
            </svg>

            <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-cream shadow-lg transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-[1.03]">
              <Image
                src="/Angel-ghibli.png"
                alt="Angel Halouane"
                fill
                sizes="(max-width: 768px) 256px, 320px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                priority
              />
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
