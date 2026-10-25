"use client";

import { Mail, MapPin } from "lucide-react";
import AnimatedSection from "@/components/animated-section";

export default function AboutSection() {
  return (
    <section id="about" className="py-16 bg-brown-light/10">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <span className="h-5 w-5 rounded-full bg-green-primary animate-pulse" />
              About Me
            </h2>
          </AnimatedSection>

          <div className="space-y-5 text-lg text-brown-dark leading-relaxed">
            <AnimatedSection delay={60}>
              <p>
                Hi everyone! I’m a full-stack developer currently based in
                Barcelona, building web platforms and a mobile app at{" "}
                <span className="font-semibold text-green-primary">
                  SANNO Health
                </span>
                . We’re working to give patients, clinicians, and researchers
                better tools, so practitioners can spend more time actually
                treating patients instead of drowning in paperwork.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={140}>
              <p>
                Before this, I co-developed{" "}
                <a
                  className="font-bold text-green-primary hover:underline"
                  href="https://sharetogo.es"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  SharetoGo
                </a>
                , a tool that helped companies reduce their carbon footprint.
                After three years of hard work, the project was acquired by{" "}
                <span className="font-semibold">Waiis</span>.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={220}>
              <p>
                While EPITECH taught me how computer science works, shipping
                real features for real users is where I truly learned the trade,
                and I’m enjoying every second of it.
              </p>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={300}>
            <div className="mt-8 flex flex-col sm:flex-row gap-6 text-brown-medium">
              <a
                href="mailto:halouane.angel@epitech.eu"
                className="group inline-flex items-center gap-2 hover:text-green-primary transition-colors"
              >
                <Mail
                  className="text-green-primary transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                  size={18}
                />
                <span>halouane.angel@epitech.eu</span>
              </a>
              <div className="inline-flex items-center gap-2 group">
                <MapPin
                  className="text-green-primary transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5"
                  size={18}
                />
                <span>Barcelona, Spain</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
