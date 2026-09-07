import React from "react";
import Reveal from "./Reveal";
import { journey } from "../data/journey";

const Journey = () => {
  return (
    <section id="Journey" className="px-6 md:px-20 py-20 md:py-28 text-white">
      <Reveal>
        <h2 className="text-3xl md:text-4xl font-bold mb-2">
          My Development Journey
        </h2>
        <p className="text-white/50 mb-12 max-w-xl">
          I don't have formal work experience yet — here's the path I've
          taken instead.
        </p>
      </Reveal>

      <ol className="relative border-l border-white/10 ml-2 space-y-8">
        {journey.map((step, i) => (
          <Reveal key={step.title} delay={i * 50}>
            <li className="ml-6 relative">
              <span
                className={`absolute -left-[31px] top-1.5 w-3 h-3 rounded-full border-2 ${
                  step.current
                    ? "bg-[#6c7fee] border-[#6c7fee]"
                    : "bg-[#0b0e1a] border-white/30"
                }`}
              />
              <h3 className="font-semibold text-white/90">
                {step.title}
                {step.current && (
                  <span className="ml-2 text-xs font-normal text-[#8b9bff]">
                    — in progress
                  </span>
                )}
              </h3>
              <p className="text-sm text-white/50 mt-1">{step.detail}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
};

export default Journey;
