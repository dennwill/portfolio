"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
import { MobileMenu } from "./mobile-menu";
import Logo from "./logo";

export default function Navbar() {
  const links = [
    { href: "/#about-me", label: "about" },
    { href: "/#services", label: "services" },
    { href: "/#projects", label: "projects" },
    { href: "/#contact-me", label: "contact" },
  ];

  const [scrollOpacity, setScrollOpacity] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Fully visible once the user has scrolled half a viewport past the hero.
      const threshold = window.innerHeight * 0.5;
      setScrollOpacity(Math.min(window.scrollY / threshold, 1));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 z-20 w-full">
      <div
        aria-hidden="true"
        className="absolute inset-0 border-b border-border bg-background/80 backdrop-blur-md"
        style={{ opacity: scrollOpacity }}
      />

      <div className="relative z-10 mx-auto hidden max-w-[1290px] items-center justify-between px-6 py-6 md:flex">
        <Logo />
        <div className="flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground lg:text-base"
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
        </div>
      </div>

      <div className="relative z-10">
        <MobileMenu links={links} />
      </div>
    </nav>
  );
}
