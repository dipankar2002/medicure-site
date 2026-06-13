'use client';

import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#services", label: "Services" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-blue-900 via-blue-800 to-green-700 text-white shadow-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <div className="bg-white rounded-lg p-1.5 flex items-center justify-center">
              <Image
                src="/logo.png"
                alt="Medicure"
                width={35}
                height={35}
                className="sm:w-[40px] sm:h-[40px] object-contain"
              />
            </div>

            <div className="min-w-0">
              <h1 className="font-bold text-white text-sm sm:text-base truncate">
                MEDICURE
              </h1>

              <p className="text-xs text-green-100 hidden sm:block">
                Pharmacy and Healthcare Service Provider
              </p>
            </div>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.href}
                href={link.href} 
                className="text-sm lg:text-base text-white/90 hover:text-white transition-colors whitespace-nowrap font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Call Button - Desktop */}
          <a
            href="tel:+917586046517"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white text-green-700 px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold hover:bg-green-50 transition-all shadow-md hover:shadow-lg flex-shrink-0 whitespace-nowrap"
          >
            <span>📞</span>
            Call Now
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <nav className="md:hidden pb-4 border-t border-white/10 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col gap-2 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2.5 text-white/90 hover:bg-white/10 hover:text-white rounded-lg transition-colors font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="tel:+917586046517"
                className="mx-4 mt-3 rounded-full bg-white text-green-700 px-4 py-2.5 text-white hover:bg-green-50 transition-all text-center font-semibold"
                onClick={() => setIsOpen(false)}
              >
                📞 Call Now
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}