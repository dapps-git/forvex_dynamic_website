"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageSquare } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Car Collection", href: "/cars" },
  { label: "Photo Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isDarkNav = scrolled || pathname !== "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isDarkNav
          ? "bg-black text-white shadow-md border-b border-white/10"
          : "bg-transparent text-[#111111]"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="flex-shrink-0 flex items-center"
          >
            <Image
              src={isDarkNav ? "/images/logo.png" : "/images/logo-dark.png"}
              alt="FORVEX DRIVES"
              width={200}
              height={200}
              className="h-16 md:h-20 w-auto object-contain scale-125 origin-left"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link ${isDarkNav ? "!text-white hover:!text-[#DBAE56]" : ""
                    } ${isActive ? "active" : ""}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className="btn-gold flex items-center gap-2 px-5 py-2.5 text-sm"
            >
              <MessageSquare size={15} />
              Enquire Now
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`md:hidden p-2 rounded-md transition-colors ${isDarkNav
                ? "text-white hover:bg-white/10"
                : "text-black hover:bg-gray-100"
              }`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${menuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <div
          className={`border-t px-4 py-4 space-y-1 ${isDarkNav
              ? "bg-black border-white/10"
              : "bg-white border-gray-100"
            }`}
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`block py-2.5 px-3 text-sm font-medium rounded-md transition-colors ${isDarkNav
                    ? `${isActive ? "text-[#DBAE56]" : "text-white"} hover:text-[#DBAE56] hover:bg-white/5`
                    : `${isActive ? "text-[#DBAE56]" : "text-gray-800"} hover:text-[#DBAE56] hover:bg-gray-50`
                  }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-3 pb-1">
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="btn-gold flex items-center justify-center gap-2 w-full py-3 text-sm"
            >
              <MessageSquare size={15} />
              Enquire Now
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
