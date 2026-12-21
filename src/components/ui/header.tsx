"use client";

import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useRef, useState } from "react";

const sections = ["Projects", "Experience", "Skills", "Contact"];

export function Header() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const { theme, setTheme } = useTheme();

  return (
    <header
      id="top"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          menu.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="wrap navigation">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <Image
            src="/art/logo.png"
            width={36}
            height={33}
            alt=""
            unoptimized
            priority
          />
          Jose Mejia
        </a>
        <div className="actions">
          <button
            className="theme"
            aria-label="Toggle dark mode"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Moon size={20} className="moon" />
            <Sun size={20} className="sun" />
          </button>
          <Link className="button resume" href="/resume">
            Résumé <ArrowUpRight size={17} />
          </Link>
          <button
            className="menu-button"
            ref={menu}
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="navigation" aria-label="Main" className={open ? "open" : ""}>
          {sections.map((section) => (
            <a
              key={section}
              href={`#${section.toLowerCase()}`}
              onClick={() => setOpen(false)}
            >
              {section}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
