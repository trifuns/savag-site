import Link from "next/link";
import { getAllPosts, type Lang } from "@/lib/topdon";

const T = {
  sr: {
    kicker: "O nama",
    title: "Auto Servis Savić — porodična radionica za vozila VW grupe",
    lead:
      "Radionica u Podgorici specijalizovana za Volkswagen, Audi, Škoda, SEAT i Cupra vozila. Spajamo tri decenije iskustva u radionici sa fabričkom dijagnostikom i zvaničnim procedurama proizvođača.",
    call: "Pozovi +382 69 976 007",
    ask: "Pošalji upit",
    imgAlt: "Motorni prostor Volkswagena — Volkswagen 16V motor",
    stats: [
      { value: "30+", label: "godina radionice" },
      { value: "VW Group", label: "zvanična licenca — prva nezavisna radionica u Crnoj Gori" },
      { value: "POSTS", label: "stručnih članaka iz naše radionice" },
      { value: "11", label: "oblasti servisa i popravki" },
    ],
    storyKicker: "Naša radionica",
    storyTitle: "Specijalizovani servis za vozila VW grupe",
    story: [
      "Radimo u sopstvenoj radionici u Pohorskoj 17 u Podgorici, opremljenoj dizalicama i alatom za kompletan servis i popravke — od redovnog servisa do zahtjevnih kvarova na motoru, mjenjaču i elektronici.",
      "Specijalizovani smo za Volkswagen, Audi, Škoda, SEAT i Cupra vozila. Zato dobro poznajemo njihove tipične kvarove, fabričke procedure i servisne intervale, a radimo sa istim alatima i dokumentacijom kao ovlašćeni servisi.",
      "Mali smo tim i svako vozilo radimo sami, od prijema do predaje — bez prepuštanja posla trećima. Prije popravke dobijate jasno objašnjenje i procjenu troškova, a nakon nje provjereno i ispravno vozilo.",
    ],
    topdonKicker: "Topdon Master Technician",
    topdonTitle: "Saradnja sa Topdonom",
    topdon: [
      "Petar Savić je Topdon Master Technician. Na Topdon Community forumu objavljuje stručne tekstove — stvarne slučajeve dijagnostike i popravki iz naše radionice.",
      "Za Topdon radi i beta testiranje novih dijagnostičkih uređaja prije nego što izađu na tržište, pa nove alate i funkcije koristimo među prvima.",
    ],
    topdonLink: "Pročitaj naše stručne članke →",
    equipmentTitle: "Oprema",
    equipment: [
      "ODIS sa GRP nalogom (VW, Audi, Škoda, SEAT, Cupra)",
      "ELSA — fabrička dokumentacija i šeme",
      "Topdon profesionalni dijagnostički uređaji",
      "Mašina za servis klime (R134a)",
      "Dizalice i specijalni alat za VAG motore i mjenjače",
      "Mjerna oprema za električnu dijagnostiku",
    ],
    valuesKicker: "Naš pristup",
    valuesTitle: "Kako radimo",
    values: [
      {
        title: "Fabrička dijagnostika",
        text: "ODIS sa sopstvenim GRP nalogom, ELSA dokumentacija i online funkcije koje koriste ovlašćeni servisi.",
        href: "/usluge/dijagnostika-vag",
      },
      {
        title: "Uzrok, ne nagađanje",
        text: "Prvo mjerimo i pronalazimo uzrok, pa tek onda mijenjamo djelove — da kvar ne dođe ponovo.",
      },
      {
        title: "Djelovi uz garanciju",
        text: "Originalni ili kvalitetni aftermarket djelovi, uz garanciju do 25 mjeseci.",
      },
      {
        title: "Znanje koje dijelimo",
        text: "Stvarne slučajeve iz radionice objavljujemo kao stručne članke — tako vidite kako radimo prije nego dođete.",
        href: "/topdon-master",
      },
    ],
    stepsTitle: "Od prijema do predaje vozila",
    steps: [
      { t: "Dijagnostika i pregled", d: "Utvrđujemo stanje vozila i greške fabričkom dijagnostikom i pregledom." },
      { t: "Preporuka i ponuda", d: "Objašnjavamo šta je potrebno i šta je hitno, uz procjenu troškova prije popravke." },
      { t: "Popravka po proceduri", d: "Radimo po zvaničnim procedurama proizvođača, sa kodiranjem i adaptacijama gdje je potrebno." },
      { t: "Provjera i predaja", d: "Brišemo greške, provjeravamo rad sistema i vozilo testiramo prije predaje." },
    ],
    brandsTitle: "Vozila koja servisiramo",
    photosTitle: "Iz radionice",
    photos: [
      { src: "/galerija/03.jpg", alt: "Unutrašnjost radionice — vozilo na dizalici" },
      { src: "/galerija/radionica/23.jpg", alt: "VW Golf 8 u radionici" },
      { src: "/galerija/radionica/21.jpg", alt: "Vozilo na dizalici u radionici" },
    ],
    gallery: "Cijela galerija →",
    visitTitle: "Gdje smo",
    addressLabel: "Adresa",
    address: "Pohorska 17, Podgorica",
    hoursLabel: "Radno vrijeme",
    hours: "Ponedjeljak – Petak: 09h – 17h",
    phoneLabel: "Telefon",
    reviews: "Pogledaj recenzije na Google Maps →",
    directions: "Uputstva do radionice →",
  },
  en: {
    kicker: "About us",
    title: "Auto Servis Savić — a family workshop for VW Group cars",
    lead:
      "A workshop in Podgorica specialising in Volkswagen, Audi, Škoda, SEAT and Cupra. We combine three decades of workshop experience with factory diagnostics and the manufacturer's official procedures.",
    call: "Call +382 69 976 007",
    ask: "Send an enquiry",
    imgAlt: "Volkswagen engine bay — VW 16V engine",
    stats: [
      { value: "30+", label: "years of the workshop" },
      { value: "VW Group", label: "official licence — the first independent workshop in Montenegro" },
      { value: "POSTS", label: "technical articles from our workshop" },
      { value: "11", label: "service and repair areas" },
    ],
    storyKicker: "Our workshop",
    storyTitle: "A specialist workshop for VW Group cars",
    story: [
      "We work in our own workshop at Pohorska 17 in Podgorica, equipped with lifts and tools for complete servicing and repairs — from routine maintenance to demanding engine, gearbox and electronics faults.",
      "We specialise in Volkswagen, Audi, Škoda, SEAT and Cupra. That's why we know their typical faults, factory procedures and service intervals well, and we work with the same tools and documentation as authorised dealers.",
      "We are a small team and do every job ourselves, from check-in to handover — nothing is passed on to third parties. Before a repair you get a clear explanation and a cost estimate, and afterwards a checked, properly working car.",
    ],
    topdonKicker: "Topdon Master Technician",
    topdonTitle: "Working with Topdon",
    topdon: [
      "Petar Savić is a Topdon Master Technician. He publishes technical articles on the Topdon Community forum — real diagnostic and repair cases from our workshop.",
      "He also beta-tests Topdon's new diagnostic tools before they reach the market, so we are among the first to use new tools and functions.",
    ],
    topdonLink: "Read our technical articles →",
    equipmentTitle: "Equipment",
    equipment: [
      "ODIS with a GRP account (VW, Audi, Škoda, SEAT, Cupra)",
      "ELSA — factory documentation and wiring diagrams",
      "Topdon professional diagnostic tools",
      "A/C service machine (R134a)",
      "Lifts and special tools for VAG engines and gearboxes",
      "Measuring equipment for electrical diagnostics",
    ],
    valuesKicker: "Our approach",
    valuesTitle: "How we work",
    values: [
      {
        title: "Factory diagnostics",
        text: "ODIS with our own GRP account, ELSA documentation and the online functions used by authorised dealers.",
        href: "/usluge/dijagnostika-vag",
      },
      {
        title: "The cause, not guesswork",
        text: "We measure and find the cause first, and only then replace parts — so the fault doesn't come back.",
      },
      {
        title: "Parts with a warranty",
        text: "Genuine or quality aftermarket parts, with a warranty of up to 25 months.",
      },
      {
        title: "Knowledge we share",
        text: "We publish real cases from the workshop as technical articles — so you can see how we work before you visit.",
        href: "/topdon-master",
      },
    ],
    stepsTitle: "From check-in to handover",
    steps: [
      { t: "Diagnosis and inspection", d: "We establish the car's condition and faults with factory diagnostics and an inspection." },
      { t: "Recommendation and quote", d: "We explain what is needed and what is urgent, with a cost estimate before any repair." },
      { t: "Repair to procedure", d: "We follow the manufacturer's official procedures, with coding and adaptations where needed." },
      { t: "Check and handover", d: "We clear fault codes, check the systems and test the car before handing it back." },
    ],
    brandsTitle: "Cars we service",
    photosTitle: "From the workshop",
    photos: [
      { src: "/galerija/03.jpg", alt: "Inside the workshop — a car on the lift" },
      { src: "/galerija/radionica/23.jpg", alt: "VW Golf 8 in the workshop" },
      { src: "/galerija/radionica/21.jpg", alt: "A car on the lift in the workshop" },
    ],
    gallery: "Full gallery →",
    visitTitle: "Find us",
    addressLabel: "Address",
    address: "Pohorska 17, Podgorica",
    hoursLabel: "Opening hours",
    hours: "Monday – Friday: 09:00 – 17:00",
    phoneLabel: "Phone",
    reviews: "See reviews on Google Maps →",
    directions: "Directions to the workshop →",
  },
};

const BRANDS = [
  { src: "/brands/vw.svg", alt: "Volkswagen" },
  { src: "/brands/audi.svg", alt: "Audi" },
  { src: "/brands/seat.svg", alt: "SEAT" },
  { src: "/brands/skoda.svg", alt: "Škoda" },
];

const MAPS_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1437.9445965428515!2d19.294942331826267!3d42.46218072723583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x134d93d28bca5551%3A0xd6ef91f7260cb865!2sAuto%20Servis%20Savi%C4%87!5e1!3m2!1sen!2s!4v1770814842460!5m2!1sen!2s";
const MAPS_LINK = "https://www.google.com/maps/search/?api=1&query=Auto+Servis+Savi%C4%87+Podgorica";

const card = "rounded-3xl border border-white/10 bg-white/[0.04] p-5 md:p-6";

export default function AboutPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const prefix = lang === "en" ? "/en" : "";
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const postCount = String(getAllPosts().length);

  return (
    <div className="mx-auto max-w-4xl space-y-12">
      <header className="space-y-4">
        <div className="text-xs uppercase tracking-widest text-white/60">{t.kicker}</div>
        <h1 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">{t.title}</h1>
        <p className="max-w-3xl text-sm leading-relaxed text-white/70">{t.lead}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a href="tel:+38269976007" className="rounded-2xl bg-brand-red px-5 py-2.5 text-sm font-medium hover:opacity-90">
            {t.call}
          </a>
          <Link
            href={`${prefix}/kontakt`}
            className="rounded-2xl border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-medium hover:bg-white/15"
          >
            {t.ask}
          </Link>
        </div>
      </header>

      <section className="overflow-hidden rounded-3xl border border-white/10 bg-black/20">
        <img src={`${base}/services/about-vw-engine.jpg`} alt={t.imgAlt} className="h-full w-full object-cover" />
      </section>

      {/* Key facts */}
      <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {t.stats.map((s) => (
          <div key={s.label} className={card}>
            <div className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
              {s.value === "POSTS" ? postCount : s.value}
            </div>
            <div className="mt-1 text-xs leading-snug text-white/60">{s.label}</div>
          </div>
        ))}
      </section>

      {/* Workshop */}
      <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-brand-red/20 to-transparent p-6 md:p-8">
        <div className="text-xs uppercase tracking-widest text-white/60">{t.storyKicker}</div>
        <h2 className="mt-2 text-xl font-semibold md:text-2xl">{t.storyTitle}</h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-white/75">
          {t.story.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <h3 className="mt-6 text-sm font-medium text-white">{t.equipmentTitle}</h3>
        <ul className="mt-3 grid gap-x-6 gap-y-2 text-sm text-white/75 sm:grid-cols-2">
          {t.equipment.map((e) => (
            <li key={e} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-brand-red" />
              <span>{e}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Topdon */}
      <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:p-8">
        <div className="text-xs uppercase tracking-widest text-white/60">{t.topdonKicker}</div>
        <h2 className="mt-2 text-xl font-semibold md:text-2xl">{t.topdonTitle}</h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-white/75">
          {t.topdon.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <Link
          href={`${prefix}/topdon-master`}
          className="mt-4 inline-flex text-sm text-white/85 underline decoration-white/30 underline-offset-4 hover:decoration-white"
        >
          {t.topdonLink}
        </Link>
      </section>

      {/* Approach */}
      <section className="space-y-5">
        <div>
          <div className="text-xs uppercase tracking-widest text-white/60">{t.valuesKicker}</div>
          <h2 className="mt-2 text-xl font-semibold md:text-2xl">{t.valuesTitle}</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {t.values.map((v) => {
            const inner = (
              <>
                <div className="font-medium text-white">{v.title}</div>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{v.text}</p>
              </>
            );
            return v.href ? (
              <Link key={v.title} href={`${prefix}${v.href}`} className={`${card} block transition hover:border-white/20 hover:bg-white/[0.07]`}>
                {inner}
              </Link>
            ) : (
              <div key={v.title} className={card}>
                {inner}
              </div>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:p-8">
        <h2 className="text-xl font-semibold">{t.stepsTitle}</h2>
        <ol className="mt-5 grid gap-4 sm:grid-cols-2">
          {t.steps.map((s, i) => (
            <li key={s.t} className="flex gap-3">
              <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-white/10 text-xs font-medium text-white">
                {i + 1}
              </span>
              <div>
                <div className="text-sm font-medium text-white">{s.t}</div>
                <div className="mt-1 text-sm text-white/65">{s.d}</div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Brands */}
      <section className="space-y-4 text-center">
        <h2 className="text-xs uppercase tracking-widest text-white/60">{t.brandsTitle}</h2>
        <div className="flex flex-wrap items-center justify-center gap-6 opacity-90">
          {BRANDS.map((b) => (
            <img key={b.alt} src={`${base}${b.src}`} alt={b.alt} className="h-10 w-auto object-contain md:h-12" />
          ))}
          <span className="text-lg font-semibold tracking-wide text-white/80">CUPRA</span>
        </div>
      </section>

      {/* Photos */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-xl font-semibold">{t.photosTitle}</h2>
          <Link href={`${prefix}/galerija`} className="text-sm text-white/60 hover:text-white">
            {t.gallery}
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {t.photos.map((p) => (
            <div key={p.src} className="overflow-hidden rounded-3xl border border-white/10 bg-black/20">
              <img src={`${base}${p.src}`} alt={p.alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* Visit */}
      <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:p-8">
        <h2 className="text-xl font-semibold">{t.visitTitle}</h2>
        <div className="mt-5 grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <dl className="space-y-4 text-sm">
            <div>
              <dt className="text-white/55">{t.addressLabel}</dt>
              <dd className="mt-1 text-white">{t.address}</dd>
            </div>
            <div>
              <dt className="text-white/55">{t.hoursLabel}</dt>
              <dd className="mt-1 text-white">{t.hours}</dd>
            </div>
            <div>
              <dt className="text-white/55">{t.phoneLabel}</dt>
              <dd className="mt-1">
                <a href="tel:+38269976007" className="text-white hover:underline">
                  +382 69 976 007
                </a>
              </dd>
            </div>
            <div className="flex flex-col gap-2 pt-2">
              <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white">
                {t.directions}
              </a>
              <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white">
                {t.reviews}
              </a>
            </div>
          </dl>
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <iframe
              title="Google Maps – Auto Servis Savić"
              src={MAPS_EMBED}
              className="h-[300px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
