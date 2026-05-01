import React from "react";
import {
  FaCss3,
  FaHtml5,
  FaJs,
  FaReact,
  FaDatabase,
  FaJava,
  FaPython,
} from "react-icons/fa";
import { SiTailwindcss, SiC } from "react-icons/si";

const Experience = () => {
  return (
    <div id="Experience" className="p-10 md:p-24 text-white">
      
      <h1 className="text-2xl md:text-4xl font-bold mb-10">
        Skills & Experience
      </h1>

      <div className="flex flex-col md:flex-row gap-12">

        {/* Skills Section */}
        <div className="md:w-1/2 space-y-8">

          {/* Frontend */}
          <div>
            <h2 className="text-xl font-semibold mb-4 text-[#465697]">
              Frontend
            </h2>
            <div className="flex flex-wrap gap-5">
              <Skill icon={<FaHtml5 color="#E34F26" size={35} />} name="HTML" />
              <Skill icon={<FaCss3 color="#1572B6" size={35} />} name="CSS" />
              <Skill icon={<SiTailwindcss color="#38BDF8" size={35} />} name="Tailwind" />
              <Skill icon={<FaJs color="#F7DF1E" size={35} />} name="JavaScript" />
              <Skill icon={<FaReact color="#61DAFB" size={35} />} name="React" />
            </div>
          </div>

          {/* Programming */}
          <div>
            <h2 className="text-xl font-semibold mb-4 text-[#465697]">
              Programming
            </h2>
            <div className="flex flex-wrap gap-5">
              <Skill icon={<SiC color="#A8B9CC" size={35} />} name="C" />
              <Skill icon={<FaJava color="#007396" size={35} />} name="Java" />
              <Skill icon={<FaPython color="#3776AB" size={35} />} name="Python" />
            </div>
          </div>

          {/* Database */}
          <div>
            <h2 className="text-xl font-semibold mb-4 text-[#465697]">
              Database
            </h2>
            <div className="flex flex-wrap gap-5">
              <Skill icon={<FaDatabase color="#4DB33D" size={35} />} name="SQL" />
            </div>
          </div>

        </div>

        {/* Projects Section */}
        <div className="md:w-1/2 space-y-6">

          <div className="bg-white/5 border border-white/10 rounded-lg p-5 hover:scale-[1.02] transition">
            <h2 className="text-xl font-semibold">Portfolio Website</h2>
            <p className="text-sm text-gray-300 mt-2">
              Built a personal portfolio using React and Tailwind CSS to showcase my skills and projects.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-lg p-5 hover:scale-[1.02] transition">
            <h2 className="text-xl font-semibold">API Based Project</h2>
            <p className="text-sm text-gray-300 mt-2">
              Developed a web app that fetches real-time data using APIs and displays dynamic content.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-lg p-5 hover:scale-[1.02] transition">
            <h2 className="text-xl font-semibold">Frontend Projects</h2>
            <p className="text-sm text-gray-300 mt-2">
              Created responsive UI designs using HTML, CSS, JavaScript, and React.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

/* Animated Skill Component */
const Skill = ({ icon, name }) => {
  return (
    <div
      className="flex flex-col items-center p-3 bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl 
      transition duration-300 
      hover:scale-110 hover:shadow-[0_0_20px_rgba(70,86,151,0.5)] 
      animate-float"
    >
      <div className="transition duration-300 hover:rotate-6">
        {icon}
      </div>
      <p className="mt-2 text-sm">{name}</p>
    </div>
  );
};

export default Experience;