"use client";

import { Mail, Phone, MapPin } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-16 bg-brown-light/10">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <span className="h-6 w-6 rounded-full bg-green-primary"></span>
            About Me
          </h2>
          <div className="prose prose-lg text-brown-dark max-w-none">
            <p>
             I’ve officially swapped my Master's cap for a full-time seat at <span className="font-bold">SharetoGo</span>, where I spend my days (and sometimes nights) crafting seamless web and mobile apps. I live at the intersection of <span className="italic">"How does this look?" </span>and <span className="italic">"How does this scale?"</span>.
            </p>
            <p>
              While I love my current role, I'm hungry for a new challenge where I can push my limits. Think we could do something cool?<span className="font-bold"> Drop me a line.</span>
            </p>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-6">
            <div className="flex items-center gap-2">
              <Mail className="text-green-primary" size={18} />
              <span>halouane.angel@epitech.eu</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="text-green-primary" size={18} />
              <span>Barcelona, Spain</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
