"use client";

import AnimatedSection from "@/components/animated-section";

interface TimelineItemProps {
  title: string;
  company: string;
  date: string;
  items?: string[];
  description?: string;
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-16 bg-brown-light/10">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
              <span className="h-5 w-5 rounded-full bg-green-primary" />
              Experience
            </h2>
          </AnimatedSection>

          <div className="timeline-container space-y-10">
            <AnimatedSection delay={60}>
              <TimelineItem
                title="Junior Full-Stack Developer"
                company="SANNO Health"
                date="Present"
                items={[
                  "Built and shipped full-stack features across a multi-service healthtech platform (TypeScript, AdonisJS, MySQL, Redis).",
                  "Delivered end-to-end clinical workflows, from automated patient communications to calendar-synced session management.",
                  "Redesigned key screens and user flows for a clearer, responsive, multilingual experience.",
                  "Extended health and wearable data tracking for clinicians and researchers.",
                  "Improved reliability and data privacy through automated tests, code reviews and secure data handling.",
                ]}
              />
            </AnimatedSection>

            <AnimatedSection delay={120}>
              <TimelineItem
                title="Freelance Web & Mobile Developer"
                company="SharetoGo (Acquired by Waiis)"
                date="March 2023 - July 2026"
                items={[
                  "Designed and developed a React Native app and web platform with a Firebase backend, leading up to its acquisition by Waiis.",
                  "Implemented key features: ride reservations, group chat per ride, reviews, user profiles, and ride management.",
                  "Focused on smooth UX and real-time interactions for a seamless carpooling experience.",
                  "Handled data structuring, authentication, and robust error handling.",
                  "Collaborated closely with a small team to deliver a functional product tailored to student and corporate commuters.",
                ]}
              />
            </AnimatedSection>

            <AnimatedSection delay={180}>
              <TimelineItem
                title="Pedagogical Assistant & Hub Manager"
                company="EPITECH"
                date="February 2025 - September 2025"
                items={[
                  "Mentored students throughout their academic and technical projects mainly in C and Python.",
                  "Gave Low-code and coding club classes to students eager to learn.",
                  "Oversaw ongoing projects and encouraged innovation and initiative.",
                  "Organized workshops, tech talks, and hackathons to enhance learning experiences.",
                  "Managed the Hub and school inventory to ensure smooth operations.",
                ]}
              />
            </AnimatedSection>

            <AnimatedSection delay={240}>
              <TimelineItem
                title="Web Developer"
                company="SARL GAZ HCFC"
                date="April 2023 - August 2023"
                description="Designed and branded a new company from the ground up to stand out in a competitive market. Developed a modern website using ReactJS and crafted the UI/UX in Figma to ensure a strong and cohesive visual identity."
              />
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({
  title,
  company,
  date,
  items,
  description,
}: TimelineItemProps) {
  return (
    <div className="relative timeline-item">
      <div className="timeline-dot" style={{ top: "24px" }} />
      <div className="clean-card rounded-2xl p-6">
        <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
          <div>
            <h3 className="text-xl font-semibold">{title}</h3>
            <p className="text-green-primary font-medium">{company}</p>
          </div>
          <div className="px-3 py-1 bg-green-light/30 text-green-primary text-sm font-medium rounded-full">
            {date}
          </div>
        </div>
        {items && (
          <ul className="space-y-2 text-brown-medium">
            {items.map((item, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <span className="h-2 w-2 rounded-full bg-green-primary mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
        {description && <p className="text-brown-medium">{description}</p>}
      </div>
    </div>
  );
}
