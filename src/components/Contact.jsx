import React from 'react';
import { restaurant } from '../data/siteData.js';

export default function Contact() {
  return (
    <section id="kontakt" className="py-20 sm:py-28">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="section-kicker">Kontakt</p>
            <h2 className="section-title">Wir freuen uns auf Ihren Besuch.</h2>
            <p className="section-copy">
              Die folgenden Kontaktdaten sind bewusst als TODO markiert, weil DESCRIPTION.md keine
              Adresse, Telefonnummer oder Öffnungszeiten enthält.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-3xl border border-gold/14 bg-rice/[0.04] p-6">
              <h3 className="font-display text-2xl text-rice">Adresse</h3>
              <p className="mt-4 text-sm leading-7 text-cream/70">{restaurant.address}</p>
              <a
                href={restaurant.routeUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex rounded-full border border-gold/35 px-5 py-3 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink"
              >
                Route planen
              </a>
            </article>
            <article className="rounded-3xl border border-gold/14 bg-rice/[0.04] p-6">
              <h3 className="font-display text-2xl text-rice">Kontakt</h3>
              <dl className="mt-4 space-y-3 text-sm leading-7 text-cream/70">
                <div>
                  <dt className="text-gold/80">Telefon</dt>
                  <dd>{restaurant.phone}</dd>
                </div>
                <div>
                  <dt className="text-gold/80">E-Mail</dt>
                  <dd>{restaurant.email}</dd>
                </div>
              </dl>
            </article>
            <article className="rounded-3xl border border-gold/14 bg-rice/[0.04] p-6 sm:col-span-2">
              <h3 className="font-display text-2xl text-rice">Öffnungszeiten</h3>
              <ul className="mt-4 grid gap-3 text-sm leading-7 text-cream/70 sm:grid-cols-2">
                {restaurant.openingHours.map((item, index) => {
                  const isLast = index === restaurant.openingHours.length - 1;

                  return (
                    <li
                      key={item}
                      className={`rounded-2xl bg-black/20 px-4 py-3 ${isLast ? 'sm:col-span-2 px-5 py-4 text-cream/85' : ''
                        }`}
                    >
                      {item}
                    </li>
                  );
                })}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
