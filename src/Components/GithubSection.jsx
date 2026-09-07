import React, { useEffect, useState } from "react";
import { FaGithub, FaStar, FaCodeBranch } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import Reveal from "./Reveal";
import { profile } from "../data/profile";

const username = profile.links.github.split("/").filter(Boolean).pop();

const GithubSection = () => {
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | error

  useEffect(() => {
    let cancelled = false;

    // Public, unauthenticated GitHub API endpoint — no key required,
    // nothing secret is ever sent from the frontend.
    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`)
      .then((res) => {
        if (!res.ok) throw new Error("GitHub API request failed");
        return res.json();
      })
      .then((data) => {
        if (!cancelled) {
          setRepos(Array.isArray(data) ? data : []);
          setStatus("success");
        }
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      id="Github"
      className="px-6 md:px-20 py-20 md:py-28 text-white"
    >
      <Reveal>
        <div className="flex items-center justify-between flex-wrap gap-4 mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              On GitHub
            </h2>
            <p className="text-white/50 max-w-xl">
              Recently updated repositories, pulled live from my profile.
            </p>
          </div>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/15 hover:bg-white/5 transition-colors text-sm font-medium"
          >
            <FaGithub size={18} /> View Full Profile
          </a>
        </div>
      </Reveal>

      {status === "loading" && (
        <p className="text-white/40 text-sm">Loading repositories…</p>
      )}

      {status === "error" && (
        <div className="border border-dashed border-white/15 rounded-2xl p-8 text-center text-white/40 max-w-xl">
          <p className="text-sm">
            Couldn't load live repository data right now. You can still
            browse everything directly on{" "}
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="text-[#8b9bff] hover:text-white"
            >
              GitHub
            </a>
            .
          </p>
        </div>
      )}

      {status === "success" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {repos.length === 0 && (
            <p className="text-white/40 text-sm">No public repositories found.</p>
          )}
          {repos.map((repo, i) => (
            <Reveal key={repo.id} delay={i * 60}>
              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="block p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-white/20 transition-colors h-full"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold truncate">{repo.name}</h3>
                  <FiExternalLink size={14} className="text-white/30 shrink-0" />
                </div>
                <p className="text-sm text-white/50 mt-2 line-clamp-2">
                  {repo.description || "No description provided."}
                </p>
                <div className="flex items-center gap-4 mt-4 text-xs text-white/40">
                  {repo.language && <span>{repo.language}</span>}
                  <span className="flex items-center gap-1">
                    <FaStar size={12} /> {repo.stargazers_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaCodeBranch size={12} /> {repo.forks_count}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
};

export default GithubSection;
