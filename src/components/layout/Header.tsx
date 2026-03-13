"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "../ui/Button";

const navigation = [
  { label: "Үйлчилгээ", href: "#services" },
  { label: "Портфолио", href: "#portfolio" },
  { label: "Бэлэн сайт", href: "#ready-websites" },
  { label: "Үнийн төлөвлөгөө", href: "#pricing" },
  { label: "Ажлын явц", href: "#process" },
  { label: "Холбоо", href: "#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    handler();
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all backdrop-blur-xl ${
        scrolled ? "bg-black/60 shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link className="flex items-center gap-2" href="#home">
          <span className="h-10 w-10 rounded-2xl bg-brand-400/70 blur-[0.5px]" />
          <span className="text-lg font-semibold text-white">2 хоногт сайт</span>
        </Link>
        <nav className="hidden items-center gap-4 text-sm text-white/70 md:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Button href="/admin" variant="secondary">
            Админ
          </Button>
          <Button href="#contact" variant="primary">
            Захиалга өгөх
          </Button>
        </div>
      </div>
    </header>
  );
}
