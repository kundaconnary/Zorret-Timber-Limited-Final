"use client";

import Image from "next/image";
import { useState } from "react";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#e2e8f0] bg-white/94 text-[#171b29] shadow-[0_12px_30px_rgba(26,28,30,0.06)] backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex min-w-0 items-center gap-3" aria-label="Zorret Timber home">
          <span className="relative block h-12 w-12 shrink-0 overflow-hidden rounded-sm border border-[#e2e8f0] bg-white">
            <Image
              src="/zorret/zorret-logo.png"
              alt=""
              fill
              sizes="48px"
              className="object-contain p-1"
              priority
            />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-semibold text-[#1a1c1e]">Zorret Timber</span>
            <span className="block truncate text-xs font-semibold uppercase text-[#64748b]">
              Industrial Solutions
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-[#334155] transition hover:text-[#f59e0b]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="https://wa.me/260977568161?text=Hello%20Zorret%20Timber%20Limited%2C%20I%20would%20like%20to%20request%20a%20quote."
            className="inline-flex h-11 items-center justify-center rounded-sm border border-[#cbd5e1] px-4 text-sm font-bold text-[#1a1c1e] transition hover:border-[#064e3b] hover:text-[#064e3b]"
          >
            WhatsApp
          </a>
          <a
            href="#contact"
            className="inline-flex h-11 items-center justify-center rounded-sm bg-[#f59e0b] px-5 text-sm font-bold text-white shadow-[0_14px_26px_rgba(245,158,11,0.22)] transition hover:bg-[#d97706]"
          >
            Request Quote
          </a>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-sm border border-[#cbd5e1] text-[#1a1c1e] lg:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation"
          onClick={() => setIsOpen((value) => !value)}
        >
          <span className="relative block h-4 w-5">
            <span
              className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition ${
                isOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[7px] h-0.5 w-5 bg-current transition ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[14px] h-0.5 w-5 bg-current transition ${
                isOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`border-t border-[#e2e8f0] bg-white px-4 py-4 shadow-[0_20px_40px_rgba(26,28,30,0.08)] lg:hidden ${
          isOpen ? "block" : "hidden"
        }`}
      >
        <nav className="mx-auto grid max-w-7xl gap-2" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-sm border border-[#e2e8f0] px-4 py-3 text-sm font-semibold text-[#334155]"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-2 rounded-sm bg-[#f59e0b] px-4 py-3 text-center text-sm font-bold text-white"
            onClick={() => setIsOpen(false)}
          >
            Request Quote
          </a>
        </nav>
      </div>
    </header>
  );
}
