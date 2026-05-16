import React from 'react';
import { galleryImages } from '../data/siteData.js';

export default function Gallery() {
  return (
    <section id="galerie" className="py-20 sm:py-28">
      <div className="section-shell">
        <div className="max-w-3xl">
          <p className="section-kicker">Galerie</p>
          <h2 className="section-title">Eindrücke aus Restaurant, Buffet und Eingang.</h2>
          <p className="section-copy">
            Hochwertige Bilder schaffen Vertrauen schon vor dem ersten Besuch. Diese Demo nutzt
            die vorhandenen Restaurantfotos aktiv und setzt sie modern, ruhig und appetitlich in
            Szene.
          </p>
        </div>

        <div className="mt-10 grid auto-rows-[260px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {galleryImages.map((image, index) => (
            <figure
              key={image.src}
              className={`group relative overflow-hidden rounded-3xl border border-gold/12 bg-rice/[0.04] shadow-xl shadow-black/20 ${
                image.featured ? 'lg:col-span-2 lg:row-span-2' : ''
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5">
                <span className="font-display text-xl text-rice">{image.title}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
