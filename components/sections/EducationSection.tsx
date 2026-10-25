"use client";

import AnimatedSection from "@/components/animated-section";

interface EducationItemProps {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export default function EducationSection() {
  return (
    <section id="education" className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
              <span className="h-5 w-5 rounded-full bg-green-primary" />
              Education
            </h2>
          </AnimatedSection>

          <div className="timeline-container space-y-10">
            <AnimatedSection delay={60}>
              <EducationItem
                degree="Degree and Master in Software Development and IT Expert"
                institution="EPITECH Technology"
                location="Barcelona, Spain"
                period="2020 - 2025"
              />
            </AnimatedSection>

            <AnimatedSection delay={120}>
              <EducationItem
                degree="Erasmus Exchange Year"
                institution="KOÇ University"
                location="Istanbul, Turkey"
                period="2023 - 2024"
              />
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}

function EducationItem({
  degree,
  institution,
  location,
  period,
}: EducationItemProps) {
  return (
    <div className="relative timeline-item">
      <div className="timeline-dot" style={{ top: "24px" }} />
      <div className="clean-card rounded-2xl p-6">
        <div className="flex flex-wrap justify-between items-start gap-4">
          <div>
            <h3 className="text-xl font-semibold">{degree}</h3>
            <p className="text-green-primary font-medium">{institution}</p>
            <p className="text-brown-medium text-sm mt-0.5">{location}</p>
          </div>
          <div className="px-3 py-1 bg-green-light/30 text-green-primary text-sm font-medium rounded-full">
            {period}
          </div>
        </div>
      </div>
    </div>
  );
}
