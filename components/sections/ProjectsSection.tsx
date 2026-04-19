import Image from "next/image";
import { ExternalLink } from "lucide-react";

interface Project {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tags: { text: string; color: "green" | "pink" | "blue" | "yellow"}[];
  url: string;
}

export default function ProjectsSection() {
  const projects: Project[] = [
    {
      title: "SharetoGo",
      subtitle: "Freelance",
      description:
        "SharetoGo is a project that transforms employee mobility into a strategic advantage by optimizing journeys through smart carpooling and sustainable commuting. This platform converts every kilometer into accurate and actionable data, allowing companies to manage their environmental impact with total transparency. As a Full-stack Developer at SharetoGo, I have been responsible for developing and maintaining the web and mobile applications, ensuring a seamless user experience and implementing new features to enhance the platform's functionality.",
      image: "/sharetogo.png",
      tags: [
        { text: "NextJS", color: "green" },
        { text: "UX/UI", color: "pink" },
        { text: "Tailwind", color: "blue" },
        { text: "React native", color: "pink" },
        { text: "Expo", color: "blue" },
      ],
      url: "http://www.sharetogo.es",
    },
    {
      title: "Hubecito",
      subtitle: "Pedagogical Project",
      description: "Hubecito is a project I developed as a pedagogical assistant at EPITECH. I designed it after noticing a very common issue as a HUB manager where students and I would have to communicate and organize projects through several platforms. Therefore, to fix this issue, I created this single platform where students could easily access all the information about the HUB, communicate with each other and share and organize their projects. Today Hubecito is still used by both parties and genuinely helps to manage the HUB projects and improve the communication.",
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
        "Aquason is a project I developed for a client who needed a refresher website for their company. He wanted a modern and professional website that would showcase the company's services and resources and mainly a way for their own clients to contact him with ease. The website is fully responsive and optimized for SEO to ensure maximum visibility and reach for the client's business.",
      image: "/aquason.png",
      tags: [
        { text: "NextJS", color: "pink" },
        { text: "Tailwindcss", color: "blue" },
      ],
      url: "https://aquason-website.vercel.app/",
    },
    {
      title: "EPITECH Barcelona - Student Life",
      subtitle: "Internship",
      description:
        "Developed this project after my internship tutor mentioned of a 'need of a fresher design' of a previously made website. The international students who were ready to travel to Barcelona to join EPITECH in this beautiful city has no idea how to get started with the arrival process. Therefore, I designed this website to help them with the process and make it easier for them to find all the information they need in one place. I designed and developed the website to ensure a user-friendly interface and seamless navigation to help the future students to enjoy their journey in a less stressful environment.",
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
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
          <span className="h-6 w-6 rounded-full bg-green-primary"></span>
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  const { title, subtitle, description, image, tags, url } = project;

  return (
    <div className="bg-cream border border-brown-light/20 rounded-xl overflow-hidden shadow-sm dark:shadow-none group">
      <div className="relative h-64 md:h-80 w-full overflow-hidden">
        <Image
          src={image || "/placeholder.svg"}
          alt={title}
          fill
          className="object-cover bg-brown-light/5 transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          <p className="text-white/80 text-sm">{subtitle}</p>
        </div>
      </div>
      <div className="p-6">
        <p className="text-brown-medium mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag, index) => (
            <span
              key={index}
              className={`px-2 py-1 bg-${tag.color}-light text-${tag.color}-primary text-xs rounded-full`}
            >
              {tag.text}
            </span>
          ))}
        </div>
        <a
          href={url}
          className="inline-flex items-center gap-1 text-green-primary font-bold hover:underline"
        >
          View Project <ExternalLink size={14} />
        </a>
      </div>
    </div>
  );
}
