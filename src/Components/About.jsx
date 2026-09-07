import React from "react";
import AboutImg from "../assets/ab.png";
import { FiCode, FiLayers, FiCompass, FiBookOpen } from "react-icons/fi";
import Reveal from "./Reveal";
import { profile, stats } from "../data/profile";

const highlights = [
  {
    icon: FiCode,
    title: "Full-Stack Development",
    text: "Comfortable across the stack — from React interfaces to Node/Express APIs backed by MongoDB and MySQL.",
  },
  {
    icon: FiLayers,
    title: "Problem Solving",
    text: "Grounded in data structures and algorithms, with a habit of breaking hard problems into small, testable pieces.",
  },
  {
    icon: FiCompass,
    title: "Real-World Applications",
    text: "I'd rather ship a working project than a perfect plan — most of what I know came from building things end to end.",
  },
  {
    icon: FiBookOpen,
    title: "Always Learning",
    text: "Currently deepening my AWS and system design knowledge alongside core CS coursework.",
  },
];

const About = () => {
  return (
    <section id="About" className="px-6 md:px-20 py-20 md:py-28 text-white">
      <Reveal>
        <div className="flex flex-col md:flex-row items-start gap-12 md:gap-16">
          {/* Image */}
          <div className="md:w-2/5 flex justify-center">
            <div className="relative">
              <div
                className="absolute -inset-4 rounded-3xl opacity-30 blur-2xl"
                style={{
                  background:
                    "radial-gradient(closest-side, rgba(108,127,238,0.4), transparent)",
                }}
                aria-hidden="true"
              />
              <img
                src={AboutImg}
                alt={`Portrait of ${profile.name}`}
                className="relative w-56 sm:w-72 object-contain rounded-2xl"
              />
            </div>
          </div>

          {/* Content */}
          <div className="md:w-3/5">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">About</h2>
            <p className="text-white/60 text-base md:text-lg max-w-2xl mb-4">
              I'm a {profile.education.degree} student at{" "}
              {profile.education.institution}, and an aspiring{" "}
              {profile.role.toLowerCase()}.
            </p>
            <p className="text-white/60 text-base md:text-lg max-w-2xl mb-10">
              {profile.summary}
            </p>

            {/* Highlights */}
            <ul className="grid sm:grid-cols-2 gap-5 mb-12">
              {highlights.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  className="flex gap-3 p-4 rounded-xl border border-white/10 bg-white/[0.03]"
                >
                  <Icon size={22} className="mt-1 text-[#8b9bff] shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">{title}</h3>
                    <p className="text-sm text-white/55">{text}</p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-white/10 pt-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl md:text-3xl font-bold text-white">
                    {stat.value ?? "—"}
                  </p>
                  <p className="text-xs md:text-sm text-white/50 mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default About;
