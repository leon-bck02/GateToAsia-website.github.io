import React, { useEffect, useState } from 'react';
import { images, restaurant } from '../data/siteData.js';

const navItems = [
  { label: 'Start', href: '#start' },
  { label: 'Menü', href: '#menue' },
  { label: 'Über uns', href: '#ueber-uns' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Reservierung', href: '#reservierung' },
  { label: 'Kontakt', href: '#kontakt' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-gold/20 bg-ink/95 shadow-2xl shadow-black/30 backdrop-blur-xl'
          : 'bg-gradient-to-b from-black/70 to-transparent'
      }`}
    >
      <nav className="section-shell flex min-h-20 items-center justify-between gap-4 py-3">
        <a href="#start" className="flex items-center gap-3" aria-label="Gate to Asia Startseite">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/35 bg-rice p-1 shadow-glow">
            <img src={images.logo} alt="" className="h-full w-full rounded-full object-contain" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-xl text-rice sm:text-2xl">{restaurant.name}</span>
            <span className="hidden text-xs uppercase tracking-[0.28em] text-gold/80 sm:block">
              Asian Restaurant
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-cream/80 transition hover:bg-rice/10 hover:text-gold"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#reservierung"
          className="hidden rounded-full bg-gold px-5 py-3 text-sm font-semibold text-ink shadow-glow transition hover:-translate-y-0.5 hover:bg-rice lg:inline-flex"
        >
          Tisch reservieren
        </a>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/25 bg-rice/10 text-rice transition hover:bg-rice/20 lg:hidden"
          aria-label={isOpen ? 'Menü schließen' : 'Menü öffnen'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          <span className="relative h-4 w-5">
            <span
              className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition ${
                isOpen ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span
              className={`absolute left-0 top-2 h-0.5 w-5 bg-current transition ${
                isOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`absolute left-0 top-4 h-0.5 w-5 bg-current transition ${
                isOpen ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </nav>

      <div
        className={`lg:hidden ${isOpen ? 'block' : 'hidden'}`}
        onClick={() => setIsOpen(false)}
      >
        <div className="mx-5 mb-5 rounded-2xl border border-gold/20 bg-ink/95 p-3 shadow-2xl shadow-black/40 backdrop-blur-xl">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="block rounded-xl px-4 py-3 text-sm font-medium text-cream/90 transition hover:bg-rice/10 hover:text-gold"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
