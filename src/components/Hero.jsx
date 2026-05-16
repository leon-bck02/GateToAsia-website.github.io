import React from 'react';
import { images, restaurant } from '../data/siteData.js';

export default function Hero() {
  return (
    <section id="start" className="relative min-h-screen overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <img
          src={images.hero}
          alt="Außenbereich und Eingang des Restaurants Gate to Asia"
          className="h-full w-full object-cover opacity-38"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/88 to-ink/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-black/50" />
      </div>

      <div className="section-shell relative grid min-h-screen items-center gap-10 pb-16 pt-32 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="max-w-3xl">
          <p className="section-kicker">Buffet · Mongolischer Grill · À la carte</p>
          <h1 className="mt-5 font-display text-5xl leading-[0.95] text-rice sm:text-6xl lg:text-7xl">
            {restaurant.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-cream/90 sm:text-xl">
            Asiatische Küche, die nach Reise schmeckt: ein großzügiges Buffet, frisch
            zusammengestellte Grillteller und À-la-carte-Klassiker in einem warmen,
            einladenden Ambiente.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#reservierung"
              className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-4 text-sm font-bold uppercase tracking-[0.16em] text-ink shadow-glow transition hover:-translate-y-0.5 hover:bg-rice"
            >
              Tisch reservieren
            </a>
            <a
              href="#menue"
              className="inline-flex items-center justify-center rounded-full border border-gold/40 bg-rice/10 px-7 py-4 text-sm font-bold uppercase tracking-[0.16em] text-rice backdrop-blur transition hover:-translate-y-0.5 hover:bg-rice/20 hover:text-gold"
            >
              Buffetzeiten ansehen
            </a>
            <a
              href="#speisekarte"
              className="inline-flex items-center justify-center rounded-full border border-rice/20 bg-black/20 px-7 py-4 text-sm font-bold uppercase tracking-[0.16em] text-rice backdrop-blur transition hover:-translate-y-0.5 hover:border-gold/40 hover:text-gold"
            >
              Menü ansehen
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 text-sm text-cream/70">
            <span className="rounded-full border border-rice/10 bg-black/25 px-4 py-2">
              {restaurant.shortLocation}
            </span>
            <span className="rounded-full border border-rice/10 bg-black/25 px-4 py-2">
              Sonn- und Feiertage: großes Buffet ganztägig
            </span>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="overflow-hidden min-h-[600px] rounded-[2rem] border border-gold/20 bg-black/30 shadow-glow">
            <img
              src={images.buffet}
              alt="Großes Buffet mit warmen Speisen, Sushi und Dessertauswahl"
              className="aspect-[3/2] w-full object-cover"
            />
            <div className="absolute inset-x-6 bottom-6 rounded-3xl border border-gold/20 bg-ink/82 p-5 backdrop-blur-xl">
              <p className="section-kicker text-xs">Buffet-Erlebnis</p>
              <p className="mt-2 font-display text-3xl leading-tight text-rice">
                Frisch wählen. Warm genießen.
              </p>
              <p className="mt-3 text-sm leading-6 text-cream/75">
                Mit mongolischem Grill, warmen Spezialitäten, Vorspeisen und süßem Abschluss.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
