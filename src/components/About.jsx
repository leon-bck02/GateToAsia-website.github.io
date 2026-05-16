import React from 'react';
import { images, restaurant } from '../data/siteData.js';

export default function About() {
  return (
    <section id="ueber-uns" className="border-y border-gold/10 bg-black/25 py-20 sm:py-28">
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="section-kicker">Über uns</p>
            <h2 className="section-title">Das Tor zu einem entspannten Abend in Asien.</h2>
            <div className="mt-6 space-y-5 text-base leading-8 text-cream/75">
              <p>
                Willkommen im {restaurant.name}: Hier wird asiatische Vielfalt als Erlebnisreise
                serviert. Unser Buffet bringt Köstlichkeiten aus China, Indien, Japan und der
                Mongolei zusammen und wird täglich frisch für Sie zubereitet.
              </p>
              <p>
                Von kalten und warmen Vorspeisen über Fisch- und Fleischgerichte bis hin zum
                mongolischen Grill und einem süßen Abschluss finden Gäste eine Auswahl, die
                unkompliziert, reichhaltig und angenehm gesellig ist.
              </p>
              <p>
                Wer lieber individuell wählt, speist à la carte. In freundlicher Atmosphäre
                möchten wir einen Ort schaffen, an dem Familie, Freunde und Genießer gerne
                zusammenkommen.
              </p>
            </div>

          </div>

          <div className="relative">
            <div className="absolute -left-4 -top-4 h-28 w-28 rounded-full border border-gold/30" />
            <div className="relative overflow-hidden rounded-3xl border border-gold/20 shadow-glow">
              <img
                src={images.grillPlate}
                alt="Teller mit frischen Zutaten für den mongolischen Grill"
                className="h-[520px] w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/75 to-transparent p-6 pt-24">
                <p className="font-display text-2xl text-rice">Frisch wählen, warm genießen.</p>
                <p className="mt-2 text-sm leading-6 text-cream/70">
                  Der mongolische Grill macht das Buffet besonders persönlich.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 overflow-hidden rounded-[2rem] border border-gold/15 bg-gradient-to-br from-rice/[0.075] via-rice/[0.035] to-black/24 shadow-glow">
          <div className="grid gap-0 lg:grid-cols-[0.8fr_1.2fr] lg:items-stretch">
            <div className="relative min-h-[340px] overflow-hidden">
              <img
                src={images.owner}
                alt="Gastgeberin von Gate to Asia im Außenbereich des Restaurants"
                className="absolute inset-0 h-full w-full object-cover object-[58%_45%]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-ink/32" />
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-12">
              <p className="section-kicker text-xs">Gastfreundschaft</p>
              <h3 className="mt-3 font-display text-4xl leading-tight text-rice sm:text-5xl">
                Persönlich willkommen.
              </h3>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-cream/78">
                Ein Besuch bei {restaurant.name} soll sich unkompliziert, herzlich und gut
                umsorgt anfühlen. Frische Auswahl, ein aufmerksamer Service und eine entspannte
                Atmosphäre stehen dabei im Mittelpunkt.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <span className="rounded-full border border-gold/20 bg-black/20 px-4 py-2 text-sm text-cream/76">
                  Herzliches Team
                </span>
                <span className="rounded-full border border-gold/20 bg-black/20 px-4 py-2 text-sm text-cream/76">
                  Frisch aufgefülltes Buffet
                </span>
                <span className="rounded-full border border-gold/20 bg-black/20 px-4 py-2 text-sm text-cream/76">
                  Entspanntes Ambiente
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
