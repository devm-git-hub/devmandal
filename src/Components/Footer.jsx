import React from "react";
import { MdOutlineEmail } from "react-icons/md";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../data/profile";

const year = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="border-t border-white/10 px-6 md:px-20 py-10 text-white">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <p className="font-bold text-lg">{profile.name}</p>
          <p className="text-sm text-white/50">{profile.role}</p>
        </div>

        <div className="flex items-center gap-5 text-white/50">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hover:text-white transition-colors"
          >
            <FaGithub size={20} />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hover:text-white transition-colors"
          >
            <FaLinkedin size={20} />
          </a>
          <a
            href={`mailto:${profile.links.email}`}
            aria-label="Email"
            className="hover:text-white transition-colors"
          >
            <MdOutlineEmail size={20} />
          </a>
        </div>
      </div>

      <p className="text-center text-xs text-white/30 mt-8">
        © {year} {profile.name}. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
