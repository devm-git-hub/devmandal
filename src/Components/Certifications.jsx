import React from "react";
import { FiExternalLink, FiAward } from "react-icons/fi";
import Reveal from "./Reveal";
import { certifications } from "../data/certifications";

const Certifications = () => {
  return (
    <section
      id="Certifications"
      className="px-6 md:px-20 py-20 md:py-28 text-white"
    >
      <Reveal>
        <h2 className="text-3xl md:text-4xl font-bold mb-2">
          Certifications
        </h2>
        <p className="text-white/50 mb-10 max-w-xl">
          Formal certifications, added as I complete them.
        </p>
      </Reveal>

      {certifications.length === 0 ? (
        <Reveal delay={80}>
          <div className="border border-dashed border-white/15 rounded-2xl p-10 text-center text-white/40 max-w-xl">
            <FiAward size={28} className="mx-auto mb-3 text-white/25" />
            <p className="text-sm">
              No certifications added yet — this section is ready in{" "}
              <code className="text-white/60">src/data/certifications.js</code>{" "}
              whenever you earn one.
            </p>
          </div>
        </Reveal>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, i) => (
            <Reveal key={cert.name} delay={i * 60}>
              <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] h-full flex flex-col">
                <FiAward size={22} className="text-[#8b9bff] mb-3" />
                <h3 className="font-semibold">{cert.name}</h3>
                <p className="text-sm text-white/50 mt-1">{cert.issuer}</p>
                <p className="text-xs text-white/35 mt-1">{cert.date}</p>
                {cert.credentialId && (
                  <p className="text-xs text-white/35 mt-1">
                    ID: {cert.credentialId}
                  </p>
                )}
                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm text-[#8b9bff] hover:text-white transition-colors"
                  >
                    View Certificate <FiExternalLink size={14} />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
};

export default Certifications;
