
import React, { useState } from "react";
import { RiCloseLine, RiMenu2Line } from "react-icons/ri";

const Navbar = () => {
  const [menu, setMenu] = useState(false);

  return (
    <nav className="fixed w-full top-0 left-0 z-50 backdrop-blur-lg bg-white/5 border-b border-white/10 text-white px-8 md:px-20 py-4 flex justify-between items-center">
      
      {/* Logo */}
      <span className="text-xl md:text-2xl font-bold tracking-wide">
        DevM<span className="text-[#465697]">.</span>
      </span>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-8 font-medium">
        <li><a href="#About" className="hover:text-[#465697] transition">About</a></li>
        <li><a href="#Experience" className="hover:text-[#465697] transition">Experience</a></li>
        <li><a href="#Projects" className="hover:text-[#465697] transition">Projects</a></li>
        <li><a href="#Footer" className="hover:text-[#465697] transition">Contact</a></li>
      </ul>

      {/* Mobile Menu Icon */}
      {menu ? (
        <RiCloseLine
          size={30}
          className="md:hidden cursor-pointer"
          onClick={() => setMenu(false)}
        />
      ) : (
        <RiMenu2Line
          size={30}
          className="md:hidden cursor-pointer"
          onClick={() => setMenu(true)}
        />
      )}

      {/* Mobile Menu */}
      {menu && (
        <div className="absolute top-16 right-6 w-48 bg-[#1f2544] rounded-xl p-4 flex flex-col gap-4 text-center shadow-lg md:hidden">
          <a href="#About" onClick={() => setMenu(false)}>About</a>
          <a href="#Experience" onClick={() => setMenu(false)}>Experience</a>
          <a href="#Projects" onClick={() => setMenu(false)}>Projects</a>
          <a href="#Footer" onClick={() => setMenu(false)}>Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;