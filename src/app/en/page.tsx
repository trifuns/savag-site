import Link from "next/link";
import HeroCarousel from "@/components/HeroCarousel";

import {
  Wrench,
  LaptopMinimalCheck,
  SlidersHorizontal,
  Disc3,
  CarFront,
  ThermometerSnowflake,
  Thermometer,
  Cog,
  Wind,
  Fuel,
  Zap,
  type LucideIcon,
} from "lucide-react";

const phoneDisplay = "+382 69 976 007";
const phoneHref = "tel:+38269976007";
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

const services: { slug: string; title: string; desc: string; Icon: LucideIcon }[] = [
  { slug: "redovni-servis", title: "Routine maintenance", desc: "Minor (oil and filters) and major (timing and auxiliary belt) services.", Icon: Wrench },
  { slug: "dijagnostika-vag", title: "Diagnostics (VAG)", desc: "ODIS online: diagnostics, software updates, coding, CP and SFD.", Icon: LaptopMinimalCheck },
  { slug: "kodiranje-i-adaptacije", title: "Coding & adaptations", desc: "Module coding, adaptations, service resets.", Icon: SlidersHorizontal },
  { slug: "kocioni-sistem", title: "Braking system", desc: "Discs, pads, sensors, brake fluid.", Icon: Disc3 },
  { slug: "trap-i-ogibljenje", title: "Suspension & steering", desc: "Bushings, shocks, links, troubleshooting.", Icon: CarFront },
  { slug: "sistem-hladjenja", title: "Air conditioning (A/C)", desc: "Refrigerant recharge, compressor, leaks, disinfection.", Icon: ThermometerSnowflake },
  { slug: "hladjenje-motora", title: "Engine cooling", desc: "Thermostat, water pump, radiator, coolant.", Icon: Thermometer },
  { slug: "servis-mjenjaca", title: "Gearbox service", desc: "DSG, CVT, automatic — oil, clutch & flywheel, adaptations.", Icon: Cog },
  { slug: "auto-elektrika", title: "Auto electrics", desc: "CAN communication, airbag, wiring, battery and charging.", Icon: Zap },
  { slug: "ubrizgavanje-goriva", title: "Fuel injection", desc: "Injectors, high-pressure pump, back-leak test, coding.", Icon: Fuel },
  { slug: "dpf-egr-adblue", title: "DPF, EGR & AdBlue", desc: "Particulate filter, EGR valve, AdBlue/SCR and NOx sensors.", Icon: Wind },
];

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-6">
      <div className="text-xs uppercase tracking-widest text-white/60">{kicker}</div>
      <h2 className="mt-2 text-2xl font-semibold md:text-3xl">{title}</h2>
    </div>
  );
}

export default function HomeEn() {
  return (
    <div className="space-y-16">
      {/* HERO */}
      <div className="-mt-10">
        <HeroCarousel />
      </div>

      {/* SERVICES */}
      <section id="usluge">
        <SectionTitle kicker="Services" title="What we do" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, desc, slug, Icon }) => (
            <Link key={slug} href={`/en/usluge/${slug}`} className="block">
              <div
                key={title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-[2px] transition
                         hover:border-white/20 hover:bg-white/[0.07]"
              >
                <div className="pointer-events-none absolute -right-24 -top-24 h-48 w-48 rounded-full bg-brand-red/15 blur-3xl opacity-0 transition group-hover:opacity-100" />

                <div className="relative flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-black/20">
                    <Icon className="h-6 w-6 text-white/85" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{desc}</p>

                    <div className="mt-4 h-px w-full bg-white/10" />
                    <div className="mt-3 text-xs text-white/55">Efficiency • Quality • Tradition</div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6">
          <Link href="/en/usluge" className="text-sm text-white/80 hover:text-white">
            View all services →
          </Link>
        </div>
      </section>

      {/* WHY US */}
      <section className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
        <SectionTitle kicker="Why us" title="A premium service standard" />
        <p className="-mt-3 mb-6 max-w-3xl text-sm leading-relaxed text-white/70">
          A family workshop with more than 30 years of experience, specialising in VW Group cars — with factory diagnostics and a partnership with Topdon, a global brand of professional diagnostic equipment.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { title: "VW Group factory diagnostics", text: "The first independent workshop in Montenegro with an official VW Group licence: ODIS with a GRP account, online coding and software updates — just like a dealer.", badge: "Licence", href: "/en/usluge/dijagnostika-vag" },
            { title: "Topdon Master Technician", text: "We work with Topdon, a global maker of diagnostic equipment: we write technical articles on the Topdon Community forum and beta-test their new tools.", badge: "Partnership", href: "/en/topdon-master" },
            { title: "Quality parts", text: "OEM or high-quality aftermarket parts, with a warranty of up to 25 months.", badge: "Warranty" },
            { title: "The cause, not guesswork", text: "We measure and find the cause first, then give a clear recommendation and cost estimate — no unnecessary part swaps.", badge: "Transparent" },
          ].map((c) => {
            const inner = (
              <>
                <div className="text-[11px] font-medium uppercase tracking-widest text-brand-red">{c.badge}</div>
                <div className="mt-2 font-medium text-white">{c.title}</div>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{c.text}</p>
              </>
            );
            const cls = "rounded-2xl border border-white/10 bg-black/20 p-5";
            return "href" in c && c.href ? (
              <Link key={c.title} href={c.href} className={`${cls} block transition hover:border-white/20 hover:bg-black/30`}>
                {inner}
              </Link>
            ) : (
              <div key={c.title} className={cls}>
                {inner}
              </div>
            );
          })}
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-white/60">Gallery</div>
            <h2 className="mt-2 text-2xl font-semibold md:text-3xl">A look inside the workshop</h2>
            <p className="mt-2 max-w-2xl text-sm text-white/70">
              Space, equipment and work details — a selection of photos from everyday service.
            </p>
          </div>

          <Link
            href="/en/galerija"
            className="hidden shrink-0 rounded-2xl border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/15 md:inline-flex"
          >
            View all →
          </Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="grid gap-4 lg:col-span-7">
            {[
              { src: "/galerija/01.jpg", alt: "Workshop" },
              { src: "/galerija/02.jpg", alt: "Service — detail" },
            ].map((img, i) => (
              <Link
                key={i}
                href="/en/galerija"
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-black/20"
              >
                <img
                  src={`${base}${img.src}`}
                  alt={img.alt}
                  loading="lazy"
                  className="h-64 w-full object-cover transition duration-300 group-hover:scale-[1.02] md:h-72"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="text-sm font-medium text-white/90">{img.alt}</div>
                  <div className="mt-1 text-xs text-white/60">Open gallery →</div>
                </div>
              </Link>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-2">
            {[
              { src: "/galerija/03.jpg", alt: "Service" },
              { src: "/galerija/04.jpg", alt: "EV vehicles" },
              { src: "/galerija/05.jpg", alt: "Other brands" },
              { src: "/galerija/06.jpg", alt: "Diagnostics" },
            ].map((img, i) => (
              <Link
                key={i}
                href="/en/galerija"
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-black/20"
              >
                <img
                  src={`${base}${img.src}`}
                  alt={img.alt}
                  loading="lazy"
                  className="h-44 w-full object-cover transition duration-300 group-hover:scale-[1.02] md:h-48"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="text-sm font-medium text-white/90">{img.alt}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-6 md:hidden">
          <Link
            href="/en/galerija"
            className="inline-flex w-full items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-5 py-3 text-sm font-medium text-white hover:bg-white/15"
          >
            View all photos →
          </Link>
        </div>
      </section>

      {/* NEWS / TOPDON */}
      <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-[2px] md:p-10">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <div className="text-xs uppercase tracking-widest text-white/60">News</div>

            <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
              Exciting partnership: our CEO Petar collaborates with Topdon on the “Share your story” campaign
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70">
              Auto Servis Savić is proud that 2024 was marked by a partnership with the global leader, Topdon!
            </p>

            <div className="mt-6">
              <Link
                href="/en/novosti/topdon-share-your-story"
                className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-6 py-3 text-sm font-medium text-white hover:bg-white/15"
              >
                Click to learn more
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-black/20">
            <img
              src={`${base}/novosti/topdon-story.jpg`}
              alt="Topdon — Share your story"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-[2px] md:p-10">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-semibold">Ready to book?</h2>
            <p className="mt-2 text-white/75">
              Send an inquiry or call us — we reply quickly during business hours.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={phoneHref}
              className="rounded-2xl bg-brand-red px-6 py-3 text-center font-medium hover:opacity-90"
            >
              Call
            </a>
            <Link
              href="/en/kontakt"
              className="rounded-2xl bg-white/10 px-6 py-3 text-center font-medium hover:bg-white/15"
            >
              Contact
            </Link>
          </div>
        </div>

        <section className="rounded-[32px] bg-black/10 p-6 backdrop-blur-[1px] md:p-8">
          <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
            <iframe
              title="Google Maps – Auto Servis Savić"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1437.9445965428515!2d19.294942331826267!3d42.46218072723583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x134d93d28bca5551%3A0xd6ef91f7260cb865!2sAuto%20Servis%20Savi%C4%87!5e1!3m2!1sen!2s!4v1770814842460!5m2!1sen!2s"
              className="h-[360px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <a
            href="https://www.google.com/search?sca_esv=4ee06a5b294f010f&sxsrf=ANbL-n7iqtNWhdYM9gWDvBjsWwRnc8TBuw:1770819160090&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOeshn9q5LkSDagJOuzJCJGWHnjjryezAGc7nUzy0jNmSt9rlWYamCdqVzGpFfa0zW3LpQPIMv9V9FrsFT39zNxNTzCEJ7xhKSq2hozn0okglCMfh1A%3D%3D&q=Auto+Servis+Savi%C4%87+Reviews&sa=X&ved=2ahUKEwi1n_63z9GSAxWUh_0HHUowHY8Q0bkNegQIIRAH&biw=1280&bih=631&dpr=3"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block text-sm text-white/80 hover:text-white"
          >
            View all reviews on Google Maps →
          </a>
        </section>
      </section>
    </div>
  );
}
