"use client";

import type React from "react";
import {
  Code,
  Server,
  Globe,
  Wrench,
  Figma,
  Terminal,
  Github,
  Container,
} from "lucide-react";
import { FaReact } from "react-icons/fa6";
import {
  RiNextjsLine,
  RiTailwindCssLine,
  RiJavascriptLine,
  RiFirebaseLine,
} from "react-icons/ri";
import { LiaNode } from "react-icons/lia";
import { BiLogoPostgresql } from "react-icons/bi";
import {
  TbBrandTypescript,
  TbBrandReactNative,
  TbBrandMysql,
  TbBrandVscode,
} from "react-icons/tb";
import { SiAdonisjs, SiRedis } from "react-icons/si";
import { Sticker } from "@/components/ui/sticker";
import AnimatedSection from "@/components/animated-section";

export default function SkillsSection() {
  return (
    <section id="skills" className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-10 flex items-center gap-3">
              <span className="h-5 w-5 rounded-full bg-green-primary" />
              Skills
            </h2>
          </AnimatedSection>

          {/* Stickers */}
          <AnimatedSection delay={60}>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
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
                  Problem Solver
                </Sticker>
              </div>
              <div
                style={{ "--rotate": "0deg", "--delay": "1s" } as React.CSSProperties}
                className="animate-float"
              >
                <Sticker color="yellow">Detail Oriented</Sticker>
              </div>
              <div
                style={{ "--rotate": "-2deg", "--delay": "1.5s" } as React.CSSProperties}
                className="animate-float"
              >
                <Sticker color="blue" rotate="left">
                  Fast Learner
                </Sticker>
              </div>
            </div>
          </AnimatedSection>

          {/* Technical Skills Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Frontend */}
            <AnimatedSection delay={100}>
              <div className="clean-card rounded-2xl p-6 h-full">
                <h3 className="text-xl font-semibold mb-4 text-green-primary flex items-center gap-2">
                  <Code size={20} />
                  Frontend &amp; Mobile
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                  <SkillIcon name="React Native" color="green">
                    <TbBrandReactNative size={24} />
                  </SkillIcon>
                  <SkillIcon name="React" color="blue">
                    <FaReact size={24} />
                  </SkillIcon>
                  <SkillIcon name="Next.js" color="blue">
                    <RiNextjsLine size={24} />
                  </SkillIcon>
                  <SkillIcon name="TypeScript" color="blue">
                    <TbBrandTypescript size={24} />
                  </SkillIcon>
                  <SkillIcon name="Tailwind CSS" color="pink">
                    <RiTailwindCssLine size={24} />
                  </SkillIcon>
                  <SkillIcon name="JavaScript" color="yellow">
                    <RiJavascriptLine size={24} />
                  </SkillIcon>
                </div>
              </div>
            </AnimatedSection>

            {/* Backend */}
            <AnimatedSection delay={160}>
              <div className="clean-card rounded-2xl p-6 h-full">
                <h3 className="text-xl font-semibold mb-4 text-pink-primary flex items-center gap-2">
                  <Server size={20} />
                  Backend
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                  <SkillIcon name="AdonisJS" color="pink">
                    <SiAdonisjs size={22} />
                  </SkillIcon>
                  <SkillIcon name="Node.js" color="green">
                    <LiaNode size={26} />
                  </SkillIcon>
                  <SkillIcon name="MySQL" color="blue">
                    <TbBrandMysql size={24} />
                  </SkillIcon>
                  <SkillIcon name="Redis" color="yellow">
                    <SiRedis size={22} />
                  </SkillIcon>
                  <SkillIcon name="Firebase" color="yellow">
                    <RiFirebaseLine size={24} />
                  </SkillIcon>
                  <SkillIcon name="PostgreSQL" color="pink">
                    <BiLogoPostgresql size={24} />
                  </SkillIcon>
                </div>
              </div>
            </AnimatedSection>

            {/* Languages */}
            <AnimatedSection delay={220}>
              <div className="clean-card rounded-2xl p-6 h-full">
                <h3 className="text-xl font-semibold mb-4 text-yellow-primary flex items-center gap-2">
                  <Globe size={20} />
                  Languages
                </h3>
                <ul className="space-y-3">
                  <li className="flex justify-between items-center p-1.5 rounded-xl hover:bg-brown-light/10 transition-colors">
                    <span>French</span>
                    <span className="text-sm bg-green-light/30 text-green-primary px-2.5 py-1 rounded-xl font-medium">
                      Native
                    </span>
                  </li>
                  <li className="flex justify-between items-center p-1.5 rounded-xl hover:bg-brown-light/10 transition-colors">
                    <span>Arabic</span>
                    <span className="text-sm bg-pink-light text-pink-primary px-2.5 py-1 rounded-xl font-medium">
                      Native
                    </span>
                  </li>
                  <li className="flex justify-between items-center p-1.5 rounded-xl hover:bg-brown-light/10 transition-colors">
                    <span>English</span>
                    <span className="text-sm bg-blue-light text-blue-primary px-2.5 py-1 rounded-xl font-medium">
                      C2 Level
                    </span>
                  </li>
                  <li className="flex justify-between items-center p-1.5 rounded-xl hover:bg-brown-light/10 transition-colors">
                    <span>Spanish</span>
                    <span className="text-sm bg-yellow-light text-yellow-primary px-2.5 py-1 rounded-xl font-medium">
                      C1 Level
                    </span>
                  </li>
                </ul>
              </div>
            </AnimatedSection>

            {/* Tools */}
            <AnimatedSection delay={280}>
              <div className="clean-card rounded-2xl p-6 h-full">
                <h3 className="text-xl font-semibold mb-4 text-blue-primary flex items-center gap-2">
                  <Wrench size={20} />
                  Tools
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                  <SkillIcon name="Git / GitHub" color="blue">
                    <Github size={22} />
                  </SkillIcon>
                  <SkillIcon name="Docker" color="blue">
                    <Container size={22} />
                  </SkillIcon>
                  <SkillIcon name="VS Code" color="blue">
                    <TbBrandVscode size={24} />
                  </SkillIcon>
                  <SkillIcon name="Figma" color="pink">
                    <Figma size={22} />
                  </SkillIcon>
                  <SkillIcon name="CLI" color="green">
                    <Terminal size={22} />
                  </SkillIcon>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillIcon({
  name,
  color,
  children,
}: {
  name: string;
  color: "green" | "blue" | "pink" | "yellow";
  children: React.ReactNode;
}) {
  const colorClasses = {
    green: "text-green-primary",
    blue: "text-blue-primary",
    pink: "text-pink-primary",
    yellow: "text-yellow-primary",
  };

  return (
    <div className="group flex flex-col items-center gap-2 p-3 rounded-2xl bg-brown-light/10 hover:bg-green-light/30 dark:hover:bg-brown-light/40 transition-all duration-300 spring-pop">
      <div
        className={`h-10 w-10 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-125 group-hover:-rotate-6 ${colorClasses[color]}`}
      >
        {children}
      </div>
      <span className="text-sm font-medium text-center">{name}</span>
    </div>
  );
}
