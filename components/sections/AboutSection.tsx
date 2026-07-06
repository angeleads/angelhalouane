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
              My aim is to build things that live on both sides of the screen.
              The part people tap and swipe, and the part that quietly keeps it
              all running underneath. A few years ago that meant helping build
              <a
                className="font-bold text-green-primary"
                href="https://sharetogo.es"
              >
                {" "}
                SharetoGo
              </a>{" "}
              from the ground up as a full-stack developer, watching an idea
              turn into an app real people used every day.
              <br />
              <br />
              After EPITECH taught me the fundamentals; shipping real products
              taught me the rest. Right now, I'm exploring what's next, looking
              for a team and a product worth getting properly obsessed with.
              <br />
              <br />
              If that sounds like what you're building, let's talk!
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
