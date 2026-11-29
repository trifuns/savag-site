import Link from "next/link";
import type { Lang } from "@/lib/topdon";

type Capability = { title: string; text: string; examples?: string };

const GRP: Record<Lang, { alt: string; caption: string }> = {
  sr: {
    alt: "GRP nalog SAVAG Company DOO — Volkswagen PC, Volkswagen CV i Audi",
    caption: "Naš GRP nalog — na slici Volkswagen putnička i privredna vozila i Audi; pristup imamo i za Škoda, SEAT i Cupra vozila.",
  },
  en: {
    alt: "GRP account of SAVAG Company DOO — Volkswagen PC, Volkswagen CV and Audi",
    caption: "Our GRP account — pictured: Volkswagen passenger and commercial vehicles and Audi; we also have access for Škoda, SEAT and Cupra.",
  },
};

const T: Record<
  Lang,
  {
    kicker: string;
    title: string;
    lead: string;
    all: string;
    book: string;
    imgAlt: string;
    capsTitle: string;
    caps: Capability[];
    whyTitle: string;
    why: string[];
    stepsTitle: string;
    steps: string[];
    note: string;
    call: string;
    ask: string;
  }
> = {
  sr: {
    kicker: "Usluge",
    title: "Fabrička dijagnostika VW Group — ODIS, GRP i ELSA",
    lead:
      "Auto Servis Savić je prva nezavisna servisna radionica u Crnoj Gori sa zvaničnom licencom za korišćenje Volkswagen Group servisnih alata. Imamo sopstveni GRP (Group Retail Portal) nalog za Volkswagen, Volkswagen privredna vozila i Audi, kao i za Škoda, SEAT i Cupra vozila — i iste online funkcije koje koriste ovlašćeni servisi, ne samo čitanje grešaka.",
    all: "Sve usluge",
    book: "Zakaži termin",
    imgAlt: "ODIS i prijava na Volkswagen Group Retail Portal (GRP) u radionici",
    capsTitle: "Šta sve možemo uraditi",
    caps: [
      {
        title: "Vođena dijagnostika (Guided Fault Finding)",
        text:
          "Kompletno skeniranje svih upravljačkih jedinica i fabrički planovi testiranja korak po korak — mjerne vrijednosti, testovi aktuatora i provjere kablova po zvaničnoj proceduri proizvođača.",
      },
      {
        title: "Online ažuriranje softvera (SVM / flash)",
        text:
          "Ažuriranje upravljačkih jedinica na najnoviji fabrički softver. Mnogi poznati kvarovi rješavaju se upravo novim softverom — bez zamjene djelova.",
        examples: "motor, DSG/TCU, ABS/ESP, infotainment, gateway",
      },
      {
        title: "Puštanje u rad novih i polovnih modula",
        text:
          "Online kodiranje i parametrizacija nakon zamjene upravljačke jedinice — modul dobija tačne fabričke podatke za konkretno vozilo (VIN), a ne kopirano kodiranje.",
        examples: "airbag, servo volan, svjetla, komforni modul",
      },
      {
        title: "Uklanjanje zaštite komponenti (Component Protection)",
        text:
          "Kod zamjene radija, navigacije, instrument table, klima panela ili drugih zaštićenih modula, zaštita se uklanja online preko fabričkog servera — bez toga modul ne radi punom funkcijom.",
      },
      {
        title: "SFD otključavanje na novijim vozilima",
        text:
          "Novija vozila (Golf 8, Octavia 4, Leon 4, A3 8Y i drugi) imaju SFD zaštitu dijagnostike. Online otključavanje omogućava kodiranje i adaptacije koje drugi alati ne mogu.",
      },
      {
        title: "Imobilajzer i ključevi",
        text:
          "Adaptacija ključeva i usklađivanje imobilajzera nakon zamjene upravljačke jedinice motora, instrument table ili brave — online, uz dokaz vlasništva nad vozilom.",
      },
      {
        title: "Osnovna podešavanja i adaptacije",
        text:
          "Fabričke procedure osnovnog podešavanja nakon popravke — leptir gasa, EGR, turbo, DSG kvačila, servisni intervali, regeneracija DPF filtera i druge.",
      },
      {
        title: "Aktiviranje fabričke opreme",
        text:
          "Kodiranje funkcija i opreme koju vozilo hardverski podržava, po fabričkim parametrima — uz provjeru kompatibilnosti prije bilo kakve izmjene.",
      },
      {
        title: "ELSA — zvanična uputstva za popravku",
        text:
          "Uz dijagnostiku koristimo fabričku dokumentaciju: šeme, momente zatezanja, tehnička rješenja i procedure za konkretan model.",
      },
    ],
    whyTitle: "Zašto je to bitno",
    why: [
      "Univerzalni dijagnostički uređaji čitaju greške i rade osnovne adaptacije, ali online funkcije — ažuriranje softvera, Component Protection, SFD i online kodiranje — rade isključivo preko zvaničnog VW Group naloga.",
      "Zato kod nas zamjena modula, kodiranje ili softverska ispravka ne zahtijevaju odlazak u ovlašćeni servis.",
    ],
    stepsTitle: "Kako izgleda dijagnostika",
    steps: [
      "Razgovor o simptomima i probna vožnja (po potrebi)",
      "Kompletno skeniranje vozila u ODIS-u i analiza grešaka",
      "Vođeni testovi i mjerenja — pronalazimo uzrok, ne samo grešku",
      "Jasan izvještaj i preporuka sa procjenom troškova prije popravke",
    ],
    note: "Napomena: dostupnost pojedinih funkcija zavisi od modela, godišta i opreme vozila.",
    call: "Pozovi +382 69 976 007",
    ask: "Pošalji upit",
  },
  en: {
    kicker: "Services",
    title: "VW Group factory diagnostics — ODIS, GRP and ELSA",
    lead:
      "Auto Servis Savić is the first independent workshop in Montenegro with an official licence to use Volkswagen Group service tools. We have our own GRP (Group Retail Portal) account for Volkswagen, Volkswagen Commercial Vehicles and Audi, as well as Škoda, SEAT and Cupra — and the same online functions used by authorised dealers, not just reading fault codes.",
    all: "All services",
    book: "Book an appointment",
    imgAlt: "ODIS and the Volkswagen Group Retail Portal (GRP) login in our workshop",
    capsTitle: "What we can do",
    caps: [
      {
        title: "Guided Fault Finding",
        text:
          "A full scan of every control unit and the manufacturer's step-by-step test plans — measured values, actuator tests and wiring checks following the official procedure.",
      },
      {
        title: "Online software updates (SVM / flashing)",
        text:
          "Updating control units to the latest factory software. Many known faults are fixed by a software update alone — no parts needed.",
        examples: "engine, DSG/TCU, ABS/ESP, infotainment, gateway",
      },
      {
        title: "Commissioning new and used modules",
        text:
          "Online coding and parameterisation after a control unit is replaced — the module receives the correct factory data for that specific car (VIN), not copied coding.",
        examples: "airbag, power steering, lighting, comfort module",
      },
      {
        title: "Component Protection removal",
        text:
          "When a radio, navigation unit, instrument cluster, climate panel or other protected module is replaced, protection is removed online via the factory server — without it the module won't work fully.",
      },
      {
        title: "SFD unlocking on newer vehicles",
        text:
          "Newer models (Golf 8, Octavia 4, Leon 4, A3 8Y and others) have SFD diagnostic protection. Online unlocking enables coding and adaptations that other tools cannot perform.",
      },
      {
        title: "Immobiliser and keys",
        text:
          "Key adaptation and immobiliser matching after replacing the engine control unit, instrument cluster or ignition lock — online, with proof of vehicle ownership.",
      },
      {
        title: "Basic settings and adaptations",
        text:
          "Factory basic-setting procedures after repairs — throttle body, EGR, turbo, DSG clutches, service intervals, DPF regeneration and more.",
      },
      {
        title: "Activating factory equipment",
        text:
          "Coding functions and equipment the car's hardware supports, to factory parameters — with a compatibility check before any change.",
      },
      {
        title: "ELSA — official repair information",
        text:
          "Alongside diagnostics we use factory documentation: wiring diagrams, torque specs, technical solutions and procedures for the exact model.",
      },
    ],
    whyTitle: "Why it matters",
    why: [
      "Universal scan tools read fault codes and perform basic adaptations, but online functions — software updates, Component Protection, SFD and online coding — only work through an official VW Group account.",
      "So with us, replacing a module, coding or a software fix doesn't require a trip to the dealer.",
    ],
    stepsTitle: "How a diagnosis works",
    steps: [
      "We talk through the symptoms and road-test the car if needed",
      "Full vehicle scan in ODIS and fault analysis",
      "Guided tests and measurements — we find the cause, not just the code",
      "A clear report and recommendation with a cost estimate before any repair",
    ],
    note: "Note: availability of individual functions depends on the vehicle's model, year and equipment.",
    call: "Call +382 69 976 007",
    ask: "Send an enquiry",
  },
};

export default function VagDiagnosticsPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const grp = GRP[lang];
  const prefix = lang === "en" ? "/en" : "";
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <div className="mx-auto max-w-4xl space-y-10">
      <header className="space-y-4">
        <div className="text-xs uppercase tracking-widest text-white/60">{t.kicker}</div>
        <h1 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">{t.title}</h1>
        <p className="max-w-3xl text-sm leading-relaxed text-white/70">{t.lead}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href={`${prefix}/#usluge`}
            className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-medium hover:bg-white/15"
          >
            {t.all}
          </Link>
          <Link
            href={`${prefix}/kontakt`}
            className="inline-flex items-center justify-center rounded-2xl bg-brand-red px-5 py-2.5 text-sm font-medium hover:opacity-90"
          >
            {t.book}
          </Link>
        </div>
      </header>

      <section className="overflow-hidden rounded-3xl border border-white/10 bg-black/20">
        <img
          src={`${base}/hero/servis-dijagnostika.jpg`}
          alt={t.imgAlt}
          className="h-full w-full object-cover"
        />
      </section>

      <section className="space-y-5">
        <h2 className="text-xl font-semibold md:text-2xl">{t.capsTitle}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {t.caps.map((c) => (
            <div key={c.title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 md:p-6">
              <div className="font-medium text-white">{c.title}</div>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{c.text}</p>
              {c.examples ? <p className="mt-3 text-xs text-white/50">{c.examples}</p> : null}
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-brand-red/20 to-transparent p-6 md:p-8">
        <h2 className="text-xl font-semibold">{t.whyTitle}</h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-white/75">
          {t.why.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <figure className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-black/20 md:max-w-sm">
          <img src={`${base}/novosti/fabricka-dijagnostika.jpg`} alt={grp.alt} loading="lazy" className="w-full" />
          <figcaption className="px-4 py-3 text-xs text-white/55">{grp.caption}</figcaption>
        </figure>
      </section>

      <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-[2px] md:p-8">
        <h2 className="text-xl font-semibold">{t.stepsTitle}</h2>
        <ol className="mt-4 space-y-3 text-sm text-white/75">
          {t.steps.map((s, i) => (
            <li key={s} className="flex gap-3">
              <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-white/10 text-xs font-medium text-white">
                {i + 1}
              </span>
              <span className="pt-0.5">{s}</span>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="tel:+38269976007"
            className="rounded-2xl bg-brand-red px-6 py-3 text-center text-sm font-medium hover:opacity-90"
          >
            {t.call}
          </a>
          <Link
            href={`${prefix}/kontakt`}
            className="rounded-2xl bg-white/10 px-6 py-3 text-center text-sm font-medium hover:bg-white/15"
          >
            {t.ask}
          </Link>
        </div>
        <p className="mt-6 text-xs text-white/55">{t.note}</p>
      </section>

    </div>
  );
}
