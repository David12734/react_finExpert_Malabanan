import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

function Logo({ scrolled }) {
  return (
    <a href="#" className="flex items-center gap-2">
      {/* Document icon matching original FinExpert logo */}
      <div className={`w-8 h-8 rounded flex items-center justify-center transition-colors duration-300 ${scrolled ? "bg-blue-600" : "bg-white/20 backdrop-blur-sm"}`}>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="1" width="10" height="13" rx="1.5" stroke="white" strokeWidth="1.5" fill="none"/>
          <path d="M5 5h6M5 7.5h6M5 10h4" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
          <rect x="9" y="10" width="6" height="6" rx="1" fill="white" fillOpacity="0.9"/>
          <path d="M10.5 12.5l1 1 2-2" stroke="#2563eb" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <span className={`font-bold text-lg tracking-tight transition-colors duration-300 ${scrolled ? "text-gray-900" : "text-white"}`}>
        FinExpert
      </span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? "bg-white shadow-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">

        {/* Logo */}
        <Logo scrolled={scrolled} />

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={`text-sm font-medium transition-colors duration-400 hover:text-blue-500 ${
                  scrolled ? "text-gray-700" : "text-white/90"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <a
          href="#contact"
          className={`hidden md:inline-flex items-center px-5 py-2.5 rounded text-sm font-semibold transition-all duration-400 ${
            scrolled
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "bg-white text-blue-700 hover:bg-blue-50"
          }`}
        >
          Get Started
        </a>

        {/* Burger Button */}
        <button
          className={`md:hidden transition-colors duration-400 ${scrolled ? "text-gray-800" : "text-white"}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } bg-white border-t border-gray-100 shadow-lg`}
      >
        <div className="px-6 py-5 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-gray-700 font-medium text-sm hover:text-blue-600 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-blue-600 text-white text-sm font-semibold px-5 py-2.5 rounded text-center hover:bg-blue-700 transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Get Started
          </a>
        </div>
      </div>
    </nav>
  );
}