import React, { useEffect, useState } from "react";
import { RiCloseLine, RiMenu2Line } from "react-icons/ri";
import useScrollSpy from "../hooks/useScrollSpy";
import { profile } from "../data/profile";

const links = [
  { id: "Home", label: "Home" },
  { id: "About", label: "About" },
  { id: "Skills", label: "Skills" },
  { id: "Projects", label: "Projects" },
  { id: "Journey", label: "Experience" },
  { id: "Certifications", label: "Certifications" },
  { id: "Contact", label: "Contact" },
];

const Navbar = () => {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useScrollSpy(links.map((l) => l.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = (id) => {
    setMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed w-full top-0 left-0 z-50 transition-colors duration-300 px-6 md:px-20 py-4 flex justify-between items-center text-white ${
        scrolled
          ? "backdrop-blur-lg bg-[#0b0e1a]/80 border-b border-white/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <a
        href="#Home"
        onClick={(e) => {
          e.preventDefault();
          handleLinkClick("Home");
        }}
        className="text-xl md:text-2xl font-bold tracking-wide"
      >
        {profile.name.split(" ")[0]}
        <span className="text-[#6c7fee]">.</span>
      </a>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-8 font-medium text-sm">
        {links.map((link) => (
          <li key={link.id}>
            <a
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              className={`relative py-1 transition-colors ${
                activeId === link.id ? "text-white" : "text-white/60 hover:text-white"
              }`}
            >
              {link.label}
              {activeId === link.id && (
                <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#6c7fee] rounded-full" />
              )}
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile Menu Icon */}
      <button
        type="button"
        className="md:hidden"
        aria-label={menu ? "Close menu" : "Open menu"}
        aria-expanded={menu}
        onClick={() => setMenu((m) => !m)}
      >
        {menu ? <RiCloseLine size={28} /> : <RiMenu2Line size={26} />}
      </button>

      {/* Mobile Menu */}
      {menu && (
        <div className="absolute top-16 right-6 w-56 bg-[#12162a] border border-white/10 rounded-xl p-4 flex flex-col gap-1 shadow-2xl md:hidden">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                activeId === link.id
                  ? "bg-white/5 text-white"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
