import React from 'react';
import { buffetHighlights, buffetIncludes, buffetSchedule, menuCategories } from '../data/menuData.js';
import { images } from '../data/siteData.js';

export default function MenuSection() {
  return (
    <section id="menue" className="py-20 sm:py-28">
      <div className="section-shell">
        <div className="relative mb-16 overflow-hidden rounded-[2rem] border border-gold/15 bg-gradient-to-br from-[#1b110d] via-ink to-black shadow-glow">
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
          <div className="grid gap-0 xl:grid-cols-[1.08fr_0.92fr]">
            <div className="relative min-h-[420px] overflow-hidden lg:min-h-[520px]">
              <img
                src={images.buffetSection}
                alt="Großes Asia-Buffet mit warmen Gerichten"
                className="absolute inset-0 h-full w-full object-cover object-center"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-black/20 to-ink/90" />
              <div className="absolute inset-x-6 bottom-6 rounded-3xl border border-gold/20 bg-ink/78 p-5 backdrop-blur-xl">
                <p className="section-kicker text-xs">Buffet im Fokus</p>
                <h2 className="mt-2 font-display text-4xl leading-tight text-gold">
                  Das Buffet-Erlebnis
                </h2>
                <p className="mt-3 text-sm leading-6 text-cream/78">
                  Frisch aufgefüllt, vielseitig kombinierbar und mit mongolischem Grill als
                  persönlichem Highlight.
                </p>
              </div>
            </div>

            <div className="relative p-6 sm:p-8 lg:p-10">
              <div className="max-w-2xl">
                <p className="section-kicker text-xs">Zeiten & Preise</p>
                <h3 className="mt-3 font-display text-3xl leading-tight text-rice sm:text-4xl">
                  Drei Buffet-Momente für jeden Anlass.
                </h3>
                <p className="mt-4 text-base leading-8 text-cream/75">
                  Mittags kompakt, abends großzügig und an Sonn- und Feiertagen ganztägig:
                  hier finden Gäste schnell das passende Zeitfenster.
                </p>
              </div>

              <div className="mt-8 space-y-4">
                {buffetSchedule.map((slot, index) => (
                  <article
                    key={`${slot.days}-${slot.title}`}
                    className="group relative overflow-hidden rounded-3xl border border-rice/10 bg-rice/[0.045] p-5 transition duration-300 hover:-translate-y-0.5 hover:border-gold/35 hover:bg-rice/[0.065]"
                  >
                    <div className="absolute left-0 top-0 h-full w-1 bg-gold/70" />
                    <div className="grid gap-5 sm:grid-cols-[auto_1fr_auto] sm:items-center">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/25 bg-black/28 font-display text-xl text-gold">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <div>
                        <h4 className="font-display text-2xl leading-tight text-rice">{slot.title}</h4>
                        <p className="mt-2 text-sm font-semibold uppercase tracking-[0.16em] text-gold/85">
                          {slot.days}
                        </p>
                        <p className="mt-1 text-base text-cream/86">{slot.time}</p>
                      </div>

                      <div className="rounded-2xl border border-gold/18 bg-black/28 px-5 py-4 text-left sm:min-w-40 sm:text-center">
                        <p className="text-xs uppercase tracking-[0.18em] text-cream/56">ab</p>
                        <div className="mt-1 flex items-start text-gold sm:justify-center">
                          <span className="mr-1 mt-2 text-base font-semibold">€</span>
                          <span className="font-display text-5xl font-bold leading-none">{slot.priceEuro}</span>
                          <span className="ml-1 mt-1 font-display text-xl font-bold">{slot.priceCent}</span>
                        </div>
                        <p className="mt-2 text-xs leading-5 text-cream/68">{slot.priceNote}</p>
                      </div>
                    </div>

                    <div className="mt-4 grid gap-2 border-t border-rice/10 pt-4 text-sm leading-6 text-cream/70 sm:grid-cols-2">
                      {slot.childPrices.map((price) => (
                        <p key={price}>{price}</p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-7 rounded-3xl border-2 border-gold/100 bg-black/22 p-5">
                <p className="font-display text-2xl text-gold">Inklusive Auswahl</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {buffetIncludes.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-rice/10 bg-rice/[0.045] px-4 py-2 text-sm text-cream/78"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-7 rounded-3xl border-2 border-gold/40 bg-gradient-to-r from-gold/14 via-gold/8 to-transparent p-3 sm:p-4">
                  <a
                    href="#reservierung"
                    className="inline-flex w-full items-center justify-center rounded-full bg-gold px-7 py-4 text-base font-semibold text-ink shadow-lg shadow-gold/20 transition hover:-translate-y-0.5 hover:bg-rice sm:text-lg"
                  >
                    Tisch zum Buffet reservieren
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="speisekarte" className="grid scroll-mt-28 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="section-kicker">Speisekarte</p>
            <h2 className="section-title">Ein Auszug aus unserer Asia-Küche.</h2>
            <p className="section-copy">
              Neben dem bewährten Buffet serviert Gate to Asia auch À-la-carte-Gerichte. Die
              Auswahl unten basiert auf den vorhandenen Speisekarten und ist als kompakter
              Vorgeschmack für die Website-Demo aufbereitet.
            </p>

            <div className="mt-8 overflow-hidden rounded-3xl border border-gold/20 bg-rice/[0.04] shadow-glow">
              <img
                src={images.plate}
                alt="Angerichteter Teller mit asiatischen Spezialitäten"
                className="aspect-[16/9] w-full object-cover object-center"
                loading="lazy"
              />
              <div className="p-6">
                <h3 className="font-display text-2xl text-rice">Buffet nach Geschmack</h3>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-cream/75">
                  {buffetHighlights.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            {menuCategories.map((category) => (
              <article
                key={category.category}
                className="rounded-3xl border border-gold/20 bg-gradient-to-br from-rice/[0.07] to-rice/[0.025] p-5 shadow-xl shadow-black/20 sm:p-7"
              >
                <div className="border-b border-gold/10 pb-5">
                  <h3 className="font-display text-2xl text-rice sm:text-3xl">{category.category}</h3>
                  <p className="mt-2 text-sm leading-6 text-cream/70">{category.description}</p>
                </div>
                <div className="divide-y divide-rice/10">
                  {category.items.map((item) => (
                    <div key={item.name} className="grid gap-3 py-5 sm:grid-cols-[1fr_auto] sm:items-start">
                      <div>
                        <h4 className="text-base font-semibold text-rice">{item.name}</h4>
                        <p className="mt-1 text-sm leading-6 text-cream/70">{item.detail}</p>
                      </div>
                      <p className="font-display text-xl text-gold">{item.price}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
            <p className="rounded-2xl border border-gold/10 bg-black/20 px-5 py-4 text-sm leading-6 text-cream/70">
              Hinweis: Bei vollem Betrieb kann es bei À-la-carte-Bestellungen zu Wartezeiten
              kommen. Vielen Dank für Ihr Verständnis.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
