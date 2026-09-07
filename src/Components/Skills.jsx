import React from "react";
import Reveal from "./Reveal";
import { skillGroups } from "../data/skills";

const Skills = () => {
  return (
    <section id="Skills" className="px-6 md:px-20 py-20 md:py-28 text-white">
      <Reveal>
        <h2 className="text-3xl md:text-4xl font-bold mb-2">
          Technical Skills
        </h2>
        <p className="text-white/50 mb-12 max-w-xl">
          Tools and technologies I use to build full-stack applications.
        </p>
      </Reveal>

      <div className="space-y-10">
        {skillGroups.map((group, gi) => (
          <Reveal key={group.category} delay={gi * 60}>
            <h3 className="text-sm font-semibold tracking-wide text-white/45 mb-4">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-4">
              {group.skills.map(({ name, icon: Icon, color }) => (
                <div
                  key={name}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/10 bg-white/[0.03] transition-transform duration-200 hover:-translate-y-0.5 hover:border-white/20"
                >
                  <Icon size={22} color={color} />
                  <span className="text-sm text-white/80">{name}</span>
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Skills;
