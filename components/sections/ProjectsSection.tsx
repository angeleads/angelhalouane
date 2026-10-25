"use client";

import Image from "next/image";
import { ExternalLink } from "lucide-react";
import AnimatedSection from "@/components/animated-section";

type TagColor = "green" | "pink" | "blue" | "yellow";

interface Project {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tags: { text: string; color: TagColor }[];
  url: string;
}

const TAG_CLASSES: Record<TagColor, string> = {
  green: "bg-green-light/40 text-green-primary",
  pink: "bg-pink-light text-pink-primary",
  blue: "bg-blue-light text-blue-primary",
  yellow: "bg-yellow-light text-yellow-primary",
};

export default function ProjectsSection() {
  const projects: Project[] = [
    {
      title: "SharetoGo",
      subtitle: "Freelance · Acquired by Waiis",
      description:
        "SharetoGo was built to make daily commuting smarter through employee and student carpooling, turning shared trips into measurable environmental impact data for companies. I developed and maintained both the web and mobile apps from the ground up until the platform was acquired by Waiis.",
      image: "/sharetogo.png",
      tags: [
        { text: "NextJS", color: "green" },
        { text: "UX/UI", color: "pink" },
        { text: "Tailwind", color: "blue" },
        { text: "React Native", color: "pink" },
        { text: "Expo", color: "blue" },
      ],
      url: "https://www.sharetogo.es",
    },
    {
      title: "Hubecito",
      subtitle: "Pedagogical Project",
      description:
        "While working as a pedagogical assistant at EPITECH, I noticed students and mentors were juggling too many platforms to organize HUB projects. I built Hubecito as a single place to share resources, communicate, and track student projects. It is still used on campus today.",
      image: "/hubecito.png",
      tags: [
        { text: "NextJS", color: "blue" },
        { text: "Supabase", color: "green" },
        { text: "Firebase", color: "yellow" },
      ],
      url: "https://hubster-nine.vercel.app/auth",
    },
    {
      title: "Aquason",
      subtitle: "Freelance",
      description:
        "A website refresh for a client who needed a clean, modern site to present their services and make it easy for customers to get in touch. Built to be fast, responsive, and SEO-friendly.",
      image: "/aquason.png",
      tags: [
        { text: "NextJS", color: "pink" },
        { text: "TailwindCSS", color: "blue" },
      ],
      url: "https://aquason-website.vercel.app/",
    },
    {
      title: "EPITECH Barcelona - Student Life",
      subtitle: "Internship",
      description:
        "Designed for international students moving to Barcelona to join EPITECH. It brings together everything they need for their arrival and first weeks in the city so they can settle in without the usual stress.",
      image: "/epitech-barcelona.png",
      tags: [
        { text: "NextJS", color: "green" },
        { text: "Tailwind", color: "pink" },
        { text: "UX/UI", color: "yellow" },
      ],
      url: "https://bcn-student-life.vercel.app/",
    },
  ];

  return (
    <section id="projects" className="py-16 bg-brown-light/10">
      <div className="container mx-auto px-4 max-w-5xl">
        <AnimatedSection>
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
            <span className="h-5 w-5 rounded-full bg-green-primary" />
            Projects
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <AnimatedSection
              key={project.title}
              delay={index * 90}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <ProjectCard project={project} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const { title, subtitle, description, image, tags, url } = project;

  return (
    <div className="clean-card rounded-2xl overflow-hidden flex flex-col h-full group">
      <div className="relative h-64 md:h-72 w-full overflow-hidden">
        <Image
          src={image || "/placeholder.svg"}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover bg-brown-light/5 transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
        <div className="absolute bottom-4 left-5 right-5">
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          <p className="text-white/85 text-sm">{subtitle}</p>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <p className="text-brown-medium mb-5 leading-relaxed">{description}</p>

        <div>
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag, index) => (
              <span
                key={index}
                className={`px-2.5 py-1 text-xs font-medium rounded-full transition-transform duration-200 hover:-translate-y-0.5 ${TAG_CLASSES[tag.color]}`}
              >
                {tag.text}
              </span>
            ))}
          </div>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-green-primary font-semibold group/link hover:underline"
          >
            View Project{" "}
            <ExternalLink
              size={14}
              className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </div>
  );
}
