import React from "react";

const ProjectCard = ({ title, main, link, image }) => {
  return (
    <div className="w-80 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition duration-300">
      
      {/* Image */}
      <img
        className="w-full h-44 object-cover"
        src={image}
        alt={title}
      />

      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl md:text-2xl font-bold text-white">
          {title}
        </h3>

        <p className="text-sm md:text-base text-gray-300 mt-2">
          {main}
        </p>

        <div className="mt-5 flex gap-3">
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="text-white py-2 px-4 bg-blue-600 rounded-lg hover:scale-105 transition"
          >
            View Project
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;