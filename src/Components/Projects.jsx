import React, { useState } from "react";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import { projects, projectFilters } from "../data/projects";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="Projects" className="px-6 md:px-20 py-20 md:py-28 text-white">
      <Reveal>
        <h2 className="text-3xl md:text-4xl font-bold mb-2">Projects</h2>
        <p className="text-white/50 mb-8 max-w-xl">
          A selection of things I've built, from full-stack platforms to
          focused frontend tools.
        </p>
      </Reveal>

      <Reveal delay={80}>
        <div
          className="flex flex-wrap gap-2 mb-10"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {projectFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              className={`text-sm px-4 py-2 rounded-full border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6c7fee] ${
                activeFilter === filter
                  ? "bg-[#6c7fee] border-[#6c7fee] text-white"
                  : "border-white/15 text-white/60 hover:text-white hover:border-white/30"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="flex flex-wrap gap-6 justify-center md:justify-start">
        {filtered.map((project, i) => (
          <Reveal key={project.title} delay={i * 60}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-white/40 text-sm">No projects in this category yet.</p>
      )}
    </section>
  );
};

export default Projects;
