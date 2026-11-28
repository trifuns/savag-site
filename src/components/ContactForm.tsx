"use client";

import { useState, type FormEvent } from "react";

// The site is a static export (GitHub Pages), so the form has no backend:
// it builds a message and opens WhatsApp chat with the workshop.
const WHATSAPP_NUMBER = "38269976007";

const T = {
  sr: {
    intro: "Popunite formu i otvoriće se WhatsApp sa spremnom porukom — samo pritisnite „Pošalji“. Odgovaramo u radno vrijeme.",
    name: "Ime i prezime",
    phone: "Telefon",
    vehicle: "Vozilo (npr. Golf 7 2.0 TDI)",
    message: "Poruka (simptomi, greške, šta se dešava...)",
    submit: "Pošalji preko WhatsApp-a",
    required: "Upišite ime i poruku.",
    greeting: "Pozdrav, šaljem upit sa sajta savag.me.",
    labels: { name: "Ime", phone: "Telefon", vehicle: "Vozilo", message: "Poruka" },
    fallback: "Ako se WhatsApp nije otvorio, pozovite nas na +382 69 976 007.",
  },
  en: {
    intro: "Fill in the form and WhatsApp will open with your message ready — just press “Send”. We reply during working hours.",
    name: "Full name",
    phone: "Phone",
    vehicle: "Vehicle (e.g. Golf 7 2.0 TDI)",
    message: "Message (symptoms, errors, what’s happening...)",
    submit: "Send via WhatsApp",
    required: "Please enter your name and a message.",
    greeting: "Hello, I'm sending an enquiry from savag.me.",
    labels: { name: "Name", phone: "Phone", vehicle: "Vehicle", message: "Message" },
    fallback: "If WhatsApp didn't open, call us on +382 69 976 007.",
  },
};

const field =
  "rounded-2xl bg-black/20 px-4 py-3 text-white placeholder:text-white/40 outline-none ring-1 ring-white/10 focus:ring-white/20";

export default function ContactForm({ lang }: { lang: "sr" | "en" }) {
  const t = T[lang];
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const name = get("name");
    const message = get("message");
    if (!name || !message) {
      setError(t.required);
      return;
    }
    setError(null);

    const phone = get("phone");
    const vehicle = get("vehicle");
    const lines = [
      t.greeting,
      "",
      `${t.labels.name}: ${name}`,
      ...(phone ? [`${t.labels.phone}: ${phone}`] : []),
      ...(vehicle ? [`${t.labels.vehicle}: ${vehicle}`] : []),
      "",
      `${t.labels.message}: ${message}`,
    ];

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <>
      <p className="mt-2 text-sm text-white/70">{t.intro}</p>

      <form onSubmit={onSubmit} className="mt-6 grid gap-4 md:grid-cols-2" noValidate>
        <input name="name" autoComplete="name" required aria-label={t.name} placeholder={t.name} className={field} />
        <input name="phone" type="tel" autoComplete="tel" aria-label={t.phone} placeholder={t.phone} className={field} />
        <input name="vehicle" aria-label={t.vehicle} placeholder={t.vehicle} className={`md:col-span-2 ${field}`} />
        <textarea
          name="message"
          required
          aria-label={t.message}
          placeholder={t.message}
          className={`md:col-span-2 min-h-[140px] ${field}`}
        />

        {error ? <p className="md:col-span-2 text-sm text-red-300">{error}</p> : null}

        <button
          type="submit"
          className="md:col-span-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-3 font-medium text-black hover:opacity-90"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
            <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.1-1.3A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3a8.2 8.2 0 1 1 6.9 3.8Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3Z" />
          </svg>
          {t.submit}
        </button>

        {sent ? <p className="md:col-span-2 text-xs text-white/55">{t.fallback}</p> : null}
      </form>
    </>
  );
}
