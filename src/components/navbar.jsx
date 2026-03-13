import { useState } from "react";
import { FaTrophy } from "react-icons/fa";
import { FiChevronRight, FiMenu, FiX } from "react-icons/fi";
import { FiArrowRight } from "react-icons/fi";

const navLinks = [
  { label: "Nos offres", href: "#" },
  { label: "Nos jeux", href: "#" },
  { label: "Album 2025", href: "#" },
  { label: "À propos", href: "#" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState(null);

  return (
    <div className="min-h-25 pb-10  bg-gray-100 flex flex-col items-center pt-10 px-4">
      <nav className="min-w-full max-w-6xl bg-white border border-gray-200 rounded-xl shadow-sm px-6 flex items-center justify-between h-16 relative">

        {/* Logo */}
        <a href="#" className="flex items-center gap-2 shrink-0">
          <FaTrophy className="text-green-500 text-xl" />
          <span className="font-black text-gray-900 text-lg tracking-tight leading-none">
            <span className="text-red-600">You</span>can<span className="text-green-500 ">win</span>
          </span>
          <span
            className="text-[9px] font-bold tracking-widest uppercase text-gray-400 ml-0.5 mt-0.5"
            style={{ fontFamily: "monospace" }}
          >
            GAMES
          </span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setActiveLink(link.label)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                  activeLink === link.label
                    ? "text-gray-900 bg-gray-100"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <div className="hidden md:flex items-center">
          <a
            href="#"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold text-white transition-all duration-200 hover:scale-105 active:scale-95"
            style={{
              background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)",
              boxShadow: "0 2px 12px rgba(22,163,74,0.35)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Demander une démo
            <span className="flex items-center bg-transparent justify-center w-5 h-5 bg-opacity-20 rounded-md">
            <FiArrowRight className="text-white  text-lg" />
            </span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg hover:bg-gray-100 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <FiX className="text-xl" />
          ) : (
            <FiMenu className="text-xl" />
          )}
        </button>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="absolute top-[68px] left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-lg z-50 py-3 px-4 flex flex-col gap-1 md:hidden">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}

            <div className="pt-2 border-t border-gray-100 mt-1">
              <a
                href="#"
                className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-lg text-sm font-bold text-white"
                style={{
                  background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)",
                }}
              >
                Demander une démo
                <FiChevronRight />
              </a>
            </div>
          </div>
        )}
      </nav>

    </div>
  );
}