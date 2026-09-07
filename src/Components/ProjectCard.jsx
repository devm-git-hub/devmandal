import React from "react";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

const ProjectCard = ({ project }) => {
  const { title, description, problem, tech, github, live, image } = project;

  return (
    <div className="w-full max-w-sm bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:border-white/20 flex flex-col">
      {/* Image */}
      <div className="h-44 bg-[#12162a] overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={`${title} preview`}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white/25 text-sm font-mono">
            preview coming soon
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg md:text-xl font-bold text-white">{title}</h3>

        {problem && (
          <p className="text-xs text-white/40 mt-2 italic">{problem}</p>
        )}

        <p className="text-sm text-white/60 mt-2">{description}</p>

        <div className="flex flex-wrap gap-2 mt-4">
          {tech.map((t) => (
            <span
              key={t}
              className="text-xs px-2.5 py-1 rounded-full border border-white/10 text-white/60"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex gap-3">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-white/70 hover:text-white transition-colors"
            >
              <FaGithub size={16} /> Code
            </a>
          )}
          {live && live !== "#" && (
            <a
              href={live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg bg-[#6c7fee] text-white font-medium hover:bg-[#5a6ce0] transition-colors ml-auto"
            >
              Live Demo <FiArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
