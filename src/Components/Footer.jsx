import React from "react";
import { MdOutlineEmail } from "react-icons/md";
import { CiLinkedin } from "react-icons/ci";
import { FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <div
      id="Footer"
      className="flex flex-col md:flex-row justify-between items-center bg-[#171d32] text-white px-6 md:px-16 py-10 gap-8"
    >
      {/* Left Section */}
      <div>
        <h1 className="text-3xl md:text-5xl font-bold">Contact</h1>
        <p className="text-sm md:text-lg text-gray-300 mt-2">
          Feel free to reach out!
        </p>
      </div>

      {/* Right Section */}
      <ul className="text-sm md:text-lg space-y-3">
        
        {/* Email */}
        <li className="flex items-center gap-2 hover:text-blue-400 transition">
          <MdOutlineEmail size={22} />
          <a href="mailto:devm.jobs@gmail.com">
            devm.jobs@gmail.com
          </a>
        </li>

        {/* LinkedIn */}
        <li className="flex items-center gap-2 hover:text-blue-400 transition">
          <CiLinkedin size={22} />
          <a
            href="https://www.linkedin.com/in/dev-mandal-1a3a46288/"
            target="_blank"
            rel="noreferrer"
          >
            linkedin.com/in/dev-mandal-1a3a46288/
          </a>
        </li>

        {/* GitHub */}
        <li className="flex items-center gap-2 hover:text-blue-400 transition">
          <FaGithub size={22} />
          <a
            href="https://github.com/devm-git-hub"
            target="_blank"
            rel="noreferrer"
          >
            github.com/devm-git-hub
          </a>
        </li>
      </ul>
    </div>
  );
};

export default Footer;