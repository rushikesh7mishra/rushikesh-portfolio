
"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;
      let currentSection = "home";

      links.forEach((link) => {
        const section = document.querySelector(link.href);

        if (section) {
          const element = section as HTMLElement;
          const top = element.offsetTop;
          const bottom = top + element.offsetHeight;

          if (
            scrollPosition >= top &&
            scrollPosition < bottom
          ) {
            currentSection = link.href.substring(1);
          }
        }
      });

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5
      ) {
        currentSection = "contact";
      }

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-[#C6A15B]/15 bg-[#101010]/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="font-serif text-3xl font-bold tracking-tight text-[#C6A15B] transition hover:text-[#E8D3A2]"
        >
          RKM<span className="text-[#E8D3A2]">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => {
            const isActive =
              activeSection === link.href.substring(1);

            return (
              <a
                key={link.name}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`group flex items-center gap-2 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "text-[#C6A15B]"
                    : "text-[#D5C9B5] hover:text-[#C6A15B]"
                }`}
              >
                {/* Left Active Indicator */}
                <span
                  className={`h-[2px] rounded-full bg-[#C6A15B] transition-all duration-300 ${
                    isActive
                      ? "w-[16px]"
                      : "w-0 group-hover:w-[16px]"
                  }`}
                />

                {link.name}
              </a>
            );
          })}
        </div>

        {/* Contact Button */}
        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full border border-[#C6A15B]/70 px-6 py-3 text-sm font-semibold text-[#E8D3A2] transition duration-300 hover:bg-[#C6A15B] hover:text-[#101010] md:flex"
        >
          Let's Talk
          <ArrowUpRight size={16} />
        </a>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-[#C6A15B]/30 p-2 text-[#C6A15B] transition hover:bg-[#C6A15B]/10 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-[#C6A15B]/15 bg-[#101010] px-6 py-5 shadow-xl md:hidden">
          {links.map((link) => {
            const isActive =
              activeSection === link.href.substring(1);

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive ? "location" : undefined}
                className={`flex items-center gap-3 border-b border-[#C6A15B]/10 py-4 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "text-[#C6A15B]"
                    : "text-[#D5C9B5] hover:text-[#C6A15B]"
                }`}
              >
                <span
                  className={`h-[2px] rounded-full bg-[#C6A15B] transition-all duration-300 ${
                    isActive ? "w-[16px]" : "w-0"
                  }`}
                />

                {link.name}
              </a>
            );
          })}

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#C6A15B] px-5 py-3 font-semibold text-[#101010] transition hover:bg-[#E8D3A2]"
          >
            Let's Talk
            <ArrowUpRight size={17} />
          </a>
        </div>
      )}
    </header>
  );
}
