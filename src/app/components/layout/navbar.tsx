"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks
        .map(({ href }) => document.querySelector(href))
        .filter((section): section is Element => section !== null);

      const current = sections.find((section) => {
        const rect = section.getBoundingClientRect();
        // Diubah dari 150 ke 100 agar lebih akurat dengan tinggi navbar ~72px
        return rect.top <= 100 && rect.bottom > 100;
      });

      if (current?.id) setActiveSection(current.id);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "border-b border-border bg-background/80 shadow-sm backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-16 md:h-[72px] items-center justify-between">
          {/* 1. Brand (Kiri) */}
          <Link
            href="#home"
            onClick={closeMenu}
            className="text-lg font-semibold tracking-tight text-primary transition-opacity hover:opacity-80"
          >
            Dyala<span className="text-secondary">.</span>
          </Link>

          {/* 2. Desktop Navigation & Actions (Kanan) */}
          <div className="hidden items-center gap-6 lg:gap-8 md:flex">
            {/* Nav Links */}
            <div className="flex items-center gap-6 lg:gap-8">
              {navLinks.map((link) => {
                const sectionId = link.href.replace("#", "");
                const isActive = activeSection === sectionId;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className={`relative text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-primary"
                        : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 rounded-full bg-primary transition-all duration-300 ${
                        isActive ? "w-full" : "w-0"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>

            {/* Vertical Divider (Pemisah Visual) */}
            <div className="h-5 w-px bg-border/60" />

            {/* Theme Toggle */}
            {mounted && (
              <button
                type="button"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Toggle theme"
                className="flex size-9 items-center justify-center rounded-full border border-border bg-background text-foreground transition-all duration-200 hover:bg-muted hover:scale-105 active:scale-95"
              >
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            )}

            {/* Contact Button */}
            <Link
              href="mailto:dyalamuhammad@gmail.com"
              className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all duration-200 hover:bg-primary/90 hover:shadow-md active:scale-95"
            >
              Let's Talk
              <ArrowUpRight size={15} />
            </Link>
          </div>

          {/* 3. Mobile Actions (Kanan) */}
          <div className="flex items-center gap-2 md:hidden">
            {/* Theme Toggle for Mobile */}
            {mounted && (
              <button
                type="button"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Toggle theme"
                className="flex size-10 items-center justify-center rounded-full border border-border bg-background text-foreground transition-all duration-200 hover:bg-muted active:scale-95"
              >
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex size-10 items-center justify-center rounded-full border border-border bg-background text-foreground transition-all duration-200 hover:bg-muted active:scale-95"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Centered Modal */}
      <div
        className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center p-6 md:hidden h-[100dvh] transition-all duration-300 ${
          menuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        {/* Backdrop Blur (Klik di area gelap untuk menutup) */}
        <div
          className="absolute inset-0 bg-black/70 backdrop-blur-[120px]"
          onClick={closeMenu}
        />

        {/* Close Button (X) di tengah atas */}
        <button
          onClick={closeMenu}
          className={`absolute top-32 inset-x-0 flex justify-center z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all hover:rotate-90 duration-300 mx-auto w-fit ${menuOpen ? "scale-100 opacity-100 translate-y-0" : "scale-95 opacity-0 translate-y-4"}`}
          aria-label="Close menu"
        >
          <X size={24} />
        </button>

        {/* Menu Content (Langsung teks, center, diperbesar, tanpa background card) */}
        <div
          className={`relative flex flex-col items-center gap-6 w-full max-w-md transition-all duration-300 ${
            menuOpen
              ? "scale-100 opacity-100 translate-y-0"
              : "scale-95 opacity-0 translate-y-4"
          }`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className={`text-2xl font-bold tracking-tight text-center transition-colors duration-200 ${
                activeSection === link.href.slice(1)
                  ? "text-primary"
                  : "text-foreground/80 hover:text-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}

          {/* Divider estetik untuk tengah */}
          <div className="w-16 h-1 bg-primary/50 rounded-full my-2" />

          <Link
            href="mailto:dyalamuhammad@gmail.com"
            onClick={closeMenu}
            className="flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-lg font-bold text-primary-foreground transition-all hover:bg-primary/90 hover:scale-105 active:scale-95"
          >
            Let's Talk
            <ArrowUpRight size={20} />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
