import React from "react";
import { FiArrowUpRight, FiDownload } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import useTypewriter from "../hooks/useTypewriter";
import { profile } from "../data/profile";

const roles = ["Full Stack Developer", "React Developer", "Problem Solver"];

const CodeWindow = () => {
  const typed = useTypewriter(roles);

  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Soft glow anchored behind the one focal element */}
      <div
        className="absolute -inset-6 rounded-[28px] opacity-40 blur-2xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(108,127,238,0.35), transparent)",
        }}
        aria-hidden="true"
      />

      <div className="relative rounded-2xl border border-white/10 bg-[#0d1020]/90 backdrop-blur-xl shadow-2xl overflow-hidden">
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/[0.02]">
          <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
          <span className="ml-3 text-xs text-white/40 font-mono">
            devmandal.js
          </span>
        </div>

        {/* Code body */}
        <div className="px-5 py-6 font-mono text-[13px] leading-6 sm:text-sm sm:leading-7">
          <p>
            <span className="text-[#c792ea]">const</span>{" "}
            <span className="text-[#82aaff]">developer</span>{" "}
            <span className="text-white/60">=</span>{" "}
            <span className="text-white/60">{"{"}</span>
          </p>
          <p className="pl-4">
            <span className="text-[#f07178]">name</span>
            <span className="text-white/60">:</span>{" "}
            <span className="text-[#c3e88d]">"{profile.name}"</span>
            <span className="text-white/60">,</span>
          </p>
          <p className="pl-4">
            <span className="text-[#f07178]">role</span>
            <span className="text-white/60">:</span>{" "}
            <span className="text-[#c3e88d]">
              "{typed}
              <span className="animate-pulse text-white/70">|</span>"
            </span>
          </p>
          <p className="pl-4">
            <span className="text-[#f07178]">stack</span>
            <span className="text-white/60">:</span>{" "}
            <span className="text-white/60">[</span>
            <span className="text-[#c3e88d]">"React"</span>
            <span className="text-white/60">,</span>{" "}
            <span className="text-[#c3e88d]">"Node"</span>
            <span className="text-white/60">,</span>{" "}
            <span className="text-[#c3e88d]">"MongoDB"</span>
            <span className="text-white/60">],</span>
          </p>
          <p className="pl-4">
            <span className="text-[#f07178]">available</span>
            <span className="text-white/60">:</span>{" "}
            <span className="text-[#ff9d76]">true</span>
          </p>
          <p>
            <span className="text-white/60">{"};"}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

const Home = () => {
  return (
    <div
      id="Home"
      className="min-h-screen flex items-center px-6 md:px-20 pt-32 pb-16"
    >
      <div className="w-full flex flex-col md:flex-row items-center gap-12 md:gap-16">
        {/* Left: identity + CTAs */}
        <div className="md:w-1/2 text-white">
          <p className="text-white/50 text-base md:text-lg mb-3">
            Hi, I'm {profile.name}
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.15] mb-6">
            {profile.role}{" "}
            <span className="text-white/50 font-normal">|</span>{" "}
            <span className="text-[#8b9bff]">{profile.tagline}</span>
          </h1>

          <p className="text-white/60 text-base md:text-lg max-w-xl mb-8">
            {profile.summary}
          </p>

          <div className="flex flex-wrap gap-4 mb-8">
            <a
              href="#Projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#6c7fee] text-white font-medium hover:bg-[#5a6ce0] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6c7fee]"
            >
              View My Projects
              <FiArrowUpRight size={18} />
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/15 text-white font-medium hover:bg-white/5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6c7fee]"
            >
              Download Resume
              <FiDownload size={16} />
            </a>
          </div>

          <div className="flex items-center gap-5 text-white/50">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="hover:text-white transition-colors"
            >
              <FaGithub size={22} />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="hover:text-white transition-colors"
            >
              <FaLinkedin size={22} />
            </a>
            <a
              href={`mailto:${profile.links.email}`}
              aria-label="Send email"
              className="hover:text-white transition-colors"
            >
              <MdOutlineEmail size={22} />
            </a>
          </div>
        </div>

        {/* Right: code-window visual */}
        <div className="md:w-1/2 w-full">
          <CodeWindow />
        </div>
      </div>
    </div>
  );
};

export default Home;
