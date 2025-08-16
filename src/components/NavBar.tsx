import React from "react";

const Navbar = () => {
  return (
    <header className="w-[90rem] max-w-[90rem]  flex justify-between items-center px-20 py-10 absolute z-10">
      <div className="flex items-center gap-[0.3rem]">
        <img src="/logo.svg" alt="LifetimeArt" className="h-8 w-8" />
        <span className="text-white font-manrope text-[1.45rem] font-medium">
          LifetimeArt
        </span>
      </div>
      <nav className="flex items-center gap-[1.875rem]">
        <a
          href="#about"
          className="text-white text-base font-medium px-4 py-2 hover:text-blue-400 transition"
        >
          About
        </a>
        <a
          href="#services"
          className="text-white text-base font-medium px-4 py-2 hover:text-blue-400 transition"
        >
          Services
        </a>
        <a
          href="#our-work"
          className="text-white text-base font-medium px-4 py-2 hover:text-blue-400 transition"
        >
          Our Work
        </a>
        <a
          href="#faqs"
          className="text-white text-base font-medium px-4 py-2 hover:text-blue-400 transition"
        >
          FAQs
        </a>
        <a
          href="#contact"
          className="text-white text-base font-medium px-4 py-2 hover:text-blue-400 transition"
        >
          Contact
        </a>
      </nav>
    </header>
  );
};

export default Navbar;
