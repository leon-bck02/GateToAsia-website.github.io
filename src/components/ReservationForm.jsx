import React from 'react';
const inputClass =
  'mt-2 w-full rounded-2xl border border-gold/20 bg-black/30 px-4 py-3 text-rice outline-none transition placeholder:text-cream/40 focus:border-gold focus:ring-4 focus:ring-gold/10';

export default function ReservationForm() {
  return (
    <section id="reservierung" className="border-y border-gold/10 bg-lacquer/40 py-20 sm:py-28">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="section-kicker">Reservierung</p>
            <h2 className="section-title">Sichern Sie sich Ihren Tisch.</h2>
            <p className="section-copy">
              Für entspannte Abende, Familienessen oder den schnellen Buffetbesuch: Senden Sie
              Ihre Anfrage bequem online. Das Restaurant bestätigt die Reservierung anschließend
              persönlich.
            </p>
            <div className="mt-8 rounded-3xl border border-gold/20 bg-black/20 p-6">
              <p className="font-semibold text-gold">Wichtiger Hinweis</p>
              <p className="mt-3 text-sm leading-7 text-cream/70">
                Ihre Anfrage wird per E-Mail an das Restaurant gesendet. Die Reservierung ist erst
                nach Bestätigung gültig.
              </p>
            </div>
          </div>

          <form
            // TODO: DEIN_FORM_ID durch die echte Formspree-ID des Restaurants ersetzen.
            action="https://formspree.io/f/DEIN_FORM_ID"
            method="POST"
            className="rounded-3xl border border-gold/20 bg-rice/[0.055] p-5 shadow-glow sm:p-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-medium text-cream/80">
                Name
                <input className={inputClass} name="name" type="text" autoComplete="name" required />
              </label>
              <label className="text-sm font-medium text-cream/80">
                E-Mail
                <input className={inputClass} name="email" type="email" autoComplete="email" required />
              </label>
              <label className="text-sm font-medium text-cream/80">
                Telefonnummer
                <input className={inputClass} name="phone" type="tel" autoComplete="tel" required />
              </label>
              <label className="text-sm font-medium text-cream/80">
                Personenanzahl
                <input className={inputClass} name="guests" type="number" min="1" max="30" required />
              </label>
              <label className="text-sm font-medium text-cream/80">
                Datum
                <input className={inputClass} name="date" type="date" required />
              </label>
              <label className="text-sm font-medium text-cream/80">
                Uhrzeit
                <input className={inputClass} name="time" type="time" required />
              </label>
              <label className="text-sm font-medium text-cream/80 sm:col-span-2">
                Nachricht / besondere Wünsche
                <textarea
                  className={`${inputClass} min-h-32 resize-y`}
                  name="message"
                  placeholder="Kinderstuhl, Allergien oder Anlass?"
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-gold px-7 py-4 text-sm font-bold uppercase tracking-[0.16em] text-ink shadow-glow transition hover:-translate-y-0.5 hover:bg-rice sm:w-auto"
            >
              Anfrage senden
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
