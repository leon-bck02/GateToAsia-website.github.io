import React from 'react';
import { restaurant } from '../data/siteData.js';

const navItems = [
  { label: 'Start', href: '#start' },
  { label: 'Menü', href: '#menue' },
  { label: 'Über uns', href: '#ueber-uns' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Reservierung', href: '#reservierung' },
  { label: 'Kontakt', href: '#kontakt' },
];

export default function Footer() {
  return (
    <footer className="border-t border-gold/10 bg-black/35 py-10">
      <div className="section-shell">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-start">
          <div>
            <p className="font-display text-3xl text-rice">{restaurant.name}</p>
            <p className="mt-3 max-w-xl text-sm leading-7 text-cream/70">
              Asiatisches Buffet, mongolischer Grill und À-la-carte-Auswahl in freundlicher,
              gemütlicher Atmosphäre.
            </p>
            <p className="mt-4 text-sm text-cream/60">{restaurant.address}</p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="text-sm text-cream/70 transition hover:text-gold">
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-4 border-t border-rice/10 pt-6 text-sm text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {restaurant.name}. Website-Demo.</p>
          <div className="flex gap-5">
            {/* TODO: Rechtliche Zielseiten verlinken, sobald Impressum und Datenschutz vorhanden sind. */}
            <a href="#" className="transition hover:text-gold">
              Impressum
            </a>
            <a href="#" className="transition hover:text-gold">
              Datenschutz
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
