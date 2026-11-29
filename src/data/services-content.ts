import type { ServiceContent } from "@/components/services/ServicePage";
import type { Lang } from "@/lib/topdon";

/**
 * Content for the service detail pages that use <ServicePage>.
 * Both languages live side by side so they stay in sync.
 */

// ---------------------------------------------------------------- Redovni servis
export const REDOVNI_SERVIS: Record<Lang, ServiceContent> = {
  sr: {
    title: "Redovni servis — po fabričkim intervalima",
    lead:
      "Redovni servis održava motor, mjenjač i sigurnosne sisteme ispravnim i sprječava skupe kvarove. Mali servis je zamjena ulja i filtera, a veliki zamjena zupčastog i PK kaiša. Oba radimo po fabričkom planu za vaš model — sa uljem tačne specifikacije, kvalitetnim djelovima i resetom servisnog intervala.",
    hero: { src: "/services/hero-regular.jpg", alt: "Redovni servis vozila u radionici" },
    cardsTitle: "Šta uključuje servis",
    cards: [
      {
        title: "Mali servis — ulje i filteri",
        text: "Zamjena motornog ulja propisane specifikacije i filtera. Obim zavisi od kilometraže i servisnog plana:",
        items: [
          "Motorno ulje i uljni filter, ili",
          "Motorno ulje i svi filteri — uljni, vazduha, kabinski (polenski) i filter goriva",
          "Ulje po normi proizvođača (npr. VW 504 00 / 507 00, 508 00 / 509 00)",
          "Reset servisnog intervala",
        ],
      },
      {
        title: "Veliki servis — zupčasti i PK kaiš",
        text:
          "Zamjena zupčastog razvoda i PK (pomoćnog) kaiša po fabričkom intervalu — kilometri ili godine, šta prije nastupi. Pucanje zupčastog kaiša najčešće znači teško oštećenje motora.",
        items: [
          "Zupčasti kaiš, zatezni i vodeći roleri i pumpa vode",
          "PK kaiš sa zatezačem i rolerima",
          "Kod motora sa lancem: provjera istegnutosti lanca dijagnostikom",
        ],
      },
      {
        title: "Ulje mjenjača i Haldex spojnice",
        text:
          "Zamjena ulja i filtera DSG i automatskih mjenjača i ulja Haldex spojnice kod 4x4 vozila — po propisanom intervalu i fabričkoj proceduri (temperatura, nivo, adaptacija).",
      },
      {
        title: "Ostalo po intervalu",
        text: "Djelovi i tečnosti koji imaju svoj interval, nezavisno od zamjene ulja.",
        items: ["Svjećice (benzinski motori)", "Kočiona tečnost — upija vlagu i zato se mijenja periodično", "Antifriz — provjera zaštite od smrzavanja i zamjena po potrebi"],
      },
      {
        title: "Pregled uz svaki servis",
        text: "Uz svaki servis vozilo pregledamo na dizalici: curenja, kaiševi i crijeva, kočnice, trap i izduvni sistem — da na vrijeme vidite šta se bliži zamjeni.",
      },
      {
        title: "Akumulator, svjetla i elektronika",
        text:
          "Test akumulatora, provjera svjetala i brisača i očitavanje memorije grešaka svih upravljačkih jedinica — da sitne greške otkrijemo prije nego postanu kvar.",
      },
    ],
    info: {
      title: "Šta znače servisni intervali",
      paragraphs: [
        "Proizvođač propisuje servis po kilometrima i po vremenu — važi ono što nastupi prije. I auto koji malo vozi treba zamjenu ulja jednom godišnje, jer ulje stari i kad vozilo stoji.",
        "Vozila VW grupe (VW, Audi, Škoda, SEAT, Cupra) imaju dva režima servisa. Koji ima vaše vozilo, vidi se po kodu u servisnoj knjižici ili po VIN-u.",
      ],
      rows: [
        { label: "Fiksni interval", value: "Zamjena ulja na 15.000 km ili 1 godinu (fabrički). Naša preporuka: zamjena ulja na 10.000 km ili 1 godinu — posebno za gradsku vožnju, kratke relacije i vruća ljeta." },
        { label: "Fleksibilni (LongLife)", value: "Vozilo samo računa interval prema načinu vožnje — do 30.000 km ili 2 godine, uz posebno LongLife ulje." },
        { label: "Inspekcija", value: "Detaljniji pregled vozila — u pravilu na 2 godine, zavisno od modela." },
        { label: "Kočiona tečnost", value: "Prvi put nakon 3 godine, zatim na svake 2 godine." },
        { label: "DSG / automatik", value: "Zavisi od tipa mjenjača — npr. „mokri“ DSG (DQ250, DQ381, DQ500) na 60.000 km. Suvi DQ200 nema propisanu zamjenu ulja." },
        { label: "Veliki servis (zupčasti i PK kaiš)", value: "Po fabričkom podatku za konkretan motor — provjeravamo ga po VIN-u u fabričkoj dokumentaciji (ELSA)." },
      ],
    },
    stepsTitle: "Kako izgleda servis kod nas",
    steps: [
      "Prijem vozila: kilometraža, servisna istorija i vaše primjedbe",
      "Očitavanje grešaka i servisnih podataka iz vozila",
      "Servis po fabričkom planu, uz ulje tačne specifikacije",
      "Reset intervala, evidencija radova i preporuka za sljedeći servis",
    ],
    note: "Intervali se razlikuju po modelu, motoru i godištu — tačan plan za vaše vozilo provjeravamo po VIN-u.",
    figures: [
      { src: "/galerija/radionica/19.jpg", alt: "Audi Q5 ispred naše radionice", caption: "Audi Q5 na servisu kod nas.", portrait: true },
      { src: "/galerija/radionica/13.jpg", alt: "Motorni prostor VW Golf GTI na servisu", caption: "VW Golf GTI — motorni prostor tokom servisa.", portrait: true },
    ],
  },
  en: {
    title: "Scheduled servicing — to factory intervals",
    lead:
      "Regular servicing keeps the engine, gearbox and safety systems in good order and prevents expensive failures. A minor service is the oil and filter change; a major service is the timing belt and auxiliary belt replacement. We do both to the factory schedule for your model — with oil of the correct specification, quality parts and a service-interval reset.",
    hero: { src: "/services/hero-regular.jpg", alt: "Scheduled vehicle servicing in the workshop" },
    cardsTitle: "What a service includes",
    cards: [
      {
        title: "Minor service — oil and filters",
        text: "Engine oil of the specified grade and filters. The scope depends on mileage and the service plan:",
        items: [
          "Engine oil and oil filter, or",
          "Engine oil and all filters — oil, air, cabin (pollen) and fuel filter",
          "Oil to the manufacturer's standard (e.g. VW 504 00 / 507 00, 508 00 / 509 00)",
          "Service-interval reset",
        ],
      },
      {
        title: "Major service — timing belt and auxiliary belt",
        text:
          "Replacing the timing belt kit and the auxiliary (poly-V) belt at the factory interval — mileage or years, whichever comes first. A snapped timing belt usually means serious engine damage.",
        items: [
          "Timing belt, tensioner and idler pulleys and water pump",
          "Auxiliary (poly-V) belt with tensioner and pulleys",
          "Chain engines: checking chain stretch with diagnostics",
        ],
      },
      {
        title: "Gearbox and Haldex oil",
        text:
          "Oil and filter changes for DSG and automatic gearboxes and Haldex coupling oil on 4x4 models — at the specified interval and to the factory procedure (temperature, level, adaptation).",
      },
      {
        title: "Other items on their own interval",
        text: "Parts and fluids with their own interval, independent of the oil change.",
        items: ["Spark plugs (petrol engines)", "Brake fluid — it absorbs moisture, so it is changed periodically", "Coolant — frost protection tested and replaced when needed"],
      },
      {
        title: "Inspection with every service",
        text: "With every service the car is inspected on the lift: leaks, belts and hoses, brakes, suspension and exhaust — so you know early what will need replacing.",
      },
      {
        title: "Battery, lights and electronics",
        text:
          "Battery test, lights and wipers checked, and the fault memory of every control unit read — so small faults are caught before they become failures.",
      },
    ],
    info: {
      title: "What service intervals mean",
      paragraphs: [
        "Manufacturers specify servicing by mileage and by time — whichever comes first. Even a car that is rarely driven needs an oil change once a year, because oil ages while the car stands.",
        "VW Group vehicles (VW, Audi, Škoda, SEAT, Cupra) use two service regimes. Which one your car has is shown by the code in the service book or by the VIN.",
      ],
      rows: [
        { label: "Fixed interval", value: "Oil change every 15,000 km or 1 year (factory). Our recommendation: change the oil every 10,000 km or 1 year — especially for city driving, short trips and hot summers." },
        { label: "Flexible (LongLife)", value: "The car calculates the interval from how it is driven — up to 30,000 km or 2 years, with special LongLife oil." },
        { label: "Inspection", value: "A more detailed check of the vehicle — usually every 2 years, depending on the model." },
        { label: "Brake fluid", value: "First after 3 years, then every 2 years." },
        { label: "DSG / automatic", value: "Depends on the gearbox — e.g. wet-clutch DSG (DQ250, DQ381, DQ500) every 60,000 km. The dry DQ200 has no specified oil change." },
        { label: "Major service (timing and auxiliary belt)", value: "Per the factory data for the specific engine — we check it by VIN in the factory documentation (ELSA)." },
      ],
    },
    stepsTitle: "How a service works with us",
    steps: [
      "Check-in: mileage, service history and anything you have noticed",
      "Reading fault codes and service data from the car",
      "Service to the factory schedule with oil of the correct specification",
      "Interval reset, record of work done and a recommendation for the next service",
    ],
    note: "Intervals differ by model, engine and year — we check the exact schedule for your car by VIN.",
    figures: [
      { src: "/galerija/radionica/19.jpg", alt: "Audi Q5 in front of our workshop", caption: "An Audi Q5 in for a service.", portrait: true },
      { src: "/galerija/radionica/13.jpg", alt: "VW Golf GTI engine bay during a service", caption: "VW Golf GTI — engine bay during a service.", portrait: true },
    ],
  },
};

// ---------------------------------------------------------------- Kodiranje i adaptacije
export const KODIRANJE: Record<Lang, ServiceContent> = {
  sr: {
    title: "Kodiranje i adaptacije",
    lead:
      "Kodiranje određuje kako upravljačka jedinica radi i koje funkcije vozilo ima. Adaptacija „uči“ modul tačne vrijednosti nakon zamjene dijela ili popravke. Radimo ih fabričkim alatom ODIS sa GRP nalogom i profesionalnim dijagnostičkim uređajima — za VW, Audi, Škoda, SEAT i Cupra vozila.",
    hero: { src: "/services/hero-diagnostics.jpg", alt: "Kodiranje i adaptacije upravljačkih jedinica" },
    cardsTitle: "Šta radimo",
    cards: [
      {
        title: "Kodiranje nakon zamjene modula",
        text:
          "Novi ili polovni modul mora dobiti kodiranje za konkretno vozilo. Online kodiranjem modul dobija fabričke podatke po VIN-u, a ne prepisano kodiranje sa drugog auta.",
        items: ["Komforni modul, svjetla, instrument tabla", "Airbag, ABS/ESP, servo volan", "Upravljačka jedinica motora i mjenjača"],
      },
      {
        title: "Aktiviranje i podešavanje funkcija",
        text: "Funkcije koje vozilo hardverski podržava — po fabričkim parametrima i uz provjeru kompatibilnosti.",
        items: [
          "Start/stop — pamćenje posljednjeg stanja ili isključenje",
          "Dnevna svjetla, coming/leaving home, svjetla u ogledalima",
          "Prikazi u instrument tabli (npr. temperatura ulja, digitalna brzina)",
          "Kodiranje naknadno ugrađene opreme: kuka, parking senzori, kamera, svjetla",
        ],
      },
      {
        title: "Adaptacije nakon popravke",
        text: "Kad se zamijeni dio, upravljačka jedinica mora naučiti nove vrijednosti — inače se javljaju greške, lampice ili loš rad.",
        items: [
          "Leptir gasa, EGR ventil, aktuator turbine",
          "DSG kvačila i mehatronika (osnovno podešavanje)",
          "Kodiranje brizgaljki (IMA/IQ kod), Haldex pumpa",
          "Regulator pritiska goriva i senzori",
        ],
      },
      {
        title: "Kalibracije i servisni režimi",
        text: "Fabričke procedure koje se rade nakon zamjene djelova trapa, kočnica ili svjetala.",
        items: [
          "Senzor ugla volana (ESP)",
          "Nivo farova i senzori nivoa vazdušnog ogibljenja",
          "Elektronska parkirna kočnica — servisni režim i osnovno podešavanje",
          "Prinudna regeneracija DPF filtera",
        ],
      },
      {
        title: "Novi akumulator",
        text:
          "Registracija i kodiranje novog akumulatora (kapacitet, tip, serijski broj) kako bi ga vozilo ispravno punilo — posebno važno kod start/stop vozila.",
      },
      {
        title: "Ključevi, Component Protection i SFD",
        text:
          "Za adaptaciju ključeva, uklanjanje zaštite komponenti i SFD otključavanje koristimo online pristup preko GRP naloga — detalji na stranici Dijagnostika (VAG).",
      },
    ],
    info: {
      title: "Kodiranje, adaptacija, osnovno podešavanje — u čemu je razlika",
      paragraphs: [],
      rows: [
        { label: "Kodiranje", value: "Šta modul radi — konfiguracija za opremu, tržište i funkcije vozila." },
        { label: "Adaptacija", value: "Učenje i upis vrijednosti za konkretan dio (npr. novi leptir, ključ ili kvačilo)." },
        { label: "Osnovno podešavanje", value: "Fabrička procedura koja se pokreće nakon popravke — vozilo samo izmjeri i zapamti nove vrijednosti." },
      ],
    },
    stepsTitle: "Kako radimo",
    steps: [
      "Provjera vozila po VIN-u: oprema, verzije softvera i greške",
      "Čuvanje originalnog kodiranja — svaka izmjena može da se vrati",
      "Kodiranje ili adaptacija po fabričkim parametrima",
      "Brisanje grešaka, provjera rada i probna vožnja po potrebi",
    ],
    note: "Dostupnost pojedinih funkcija zavisi od modela, godišta, opreme i verzije softvera vozila.",
    figures: [{ src: "/services/hero-coding.jpg", alt: "Kodiranje upravljačkih jedinica na laptopu u radionici" }],
  },
  en: {
    title: "Coding and adaptations",
    lead:
      "Coding defines how a control unit works and which functions the car has. An adaptation teaches a module the correct values after a part is replaced or repaired. We do both with the factory tool ODIS and our GRP account, plus professional diagnostic equipment — for VW, Audi, Škoda, SEAT and Cupra.",
    hero: { src: "/services/hero-diagnostics.jpg", alt: "Control-unit coding and adaptations" },
    cardsTitle: "What we do",
    cards: [
      {
        title: "Coding after a module is replaced",
        text:
          "A new or used module must be coded for the specific car. With online coding it receives the factory data for that VIN — not coding copied from another car.",
        items: ["Comfort module, lighting, instrument cluster", "Airbag, ABS/ESP, power steering", "Engine and gearbox control units"],
      },
      {
        title: "Enabling and adjusting functions",
        text: "Functions the car's hardware supports — to factory parameters and with a compatibility check.",
        items: [
          "Start/stop — remember last setting or disable",
          "Daytime running lights, coming/leaving home, mirror lights",
          "Instrument displays (e.g. oil temperature, digital speed)",
          "Coding retrofitted equipment: tow bar, parking sensors, camera, lights",
        ],
      },
      {
        title: "Adaptations after repairs",
        text: "When a part is replaced, the control unit has to learn new values — otherwise you get fault codes, warning lights or poor running.",
        items: [
          "Throttle body, EGR valve, turbo actuator",
          "DSG clutches and mechatronics (basic settings)",
          "Injector coding (IMA/IQ code), Haldex pump",
          "Fuel pressure regulator and sensors",
        ],
      },
      {
        title: "Calibrations and service modes",
        text: "Factory procedures after work on the suspension, brakes or lights.",
        items: [
          "Steering angle sensor (ESP)",
          "Headlight levelling and air-suspension level sensors",
          "Electronic parking brake — service mode and basic setting",
          "Forced DPF regeneration",
        ],
      },
      {
        title: "New battery",
        text:
          "Registering and coding a new battery (capacity, type, serial number) so the car charges it correctly — especially important on start/stop vehicles.",
      },
      {
        title: "Keys, Component Protection and SFD",
        text:
          "Key adaptation, Component Protection removal and SFD unlocking use online access through our GRP account — details on the Diagnostics (VAG) page.",
      },
    ],
    info: {
      title: "Coding, adaptation, basic setting — what's the difference",
      paragraphs: [],
      rows: [
        { label: "Coding", value: "What a module does — configuration for the car's equipment, market and functions." },
        { label: "Adaptation", value: "Learning and storing values for a specific part (e.g. a new throttle body, key or clutch)." },
        { label: "Basic setting", value: "A factory procedure run after a repair — the car measures and stores the new values itself." },
      ],
    },
    stepsTitle: "How we work",
    steps: [
      "Checking the car by VIN: equipment, software versions and faults",
      "Saving the original coding — every change can be reversed",
      "Coding or adaptation to factory parameters",
      "Clearing faults, checking operation and a road test if needed",
    ],
    note: "Availability of individual functions depends on the car's model, year, equipment and software version.",
    figures: [{ src: "/services/hero-coding.jpg", alt: "Coding control units on a laptop in the workshop" }],
  },
};

// ---------------------------------------------------------------- Trap i ogibljenje
export const TRAP: Record<Lang, ServiceContent> = {
  sr: {
    title: "Trap i ogibljenje",
    lead:
      "Trap drži točkove na putu — od njega zavise upravljanje, kočenje, udobnost i trošenje guma. Pronalazimo pravi uzrok lufta, kuckanja ili nestabilnosti i mijenjamo samo ono što je stvarno istrošeno.",
    hero: { src: "/services/suspension-strut.jpg", alt: "Trap bez točka — vazdušni amortizer, glavčina i kočioni disk" },
    cardsTitle: "Šta radimo",
    cards: [
      {
        title: "Dijagnostika trapa",
        text: "Pregled na dizalici, provjera luftova polugom i probna vožnja — da nađemo tačan izvor zvuka, a ne da mijenjamo djelove nasumice.",
      },
      {
        title: "Amortizeri i opruge",
        text:
          "Istrošeni amortizeri produžavaju put kočenja i smanjuju stabilnost u krivinama. Mijenjamo ih u paru po osovini, zajedno sa ležajevima i gumama amortizera, a pukle opruge odmah.",
      },
      {
        title: "Ramena, seleni i kugle",
        text:
          "Zamjena ramena (viljuški), selen-blokova i kugli. Selene pritežemo kad je vozilo opterećeno na točkovima, kako se gume ne bi uvrtale i prerano pucale.",
      },
      {
        title: "Upravljanje",
        text: "Spone i krajnici spone, manžetne, letva volana (luft, curenje) i kontrola servo sistema. Nakon zamjene spone obavezna je geometrija.",
      },
      {
        title: "Ležajevi točkova i stabilizator",
        text: "Ležaj točka se čuje kao zujanje koje raste sa brzinom; gumice i štangle stabilizatora kao kuckanje preko neravnina. Mijenjamo ih uz provjeru ABS senzora.",
      },
      {
        title: "Vazdušno ogibljenje",
        text:
          "Audi A6 allroad, A8, Q7, VW Touareg i druga vozila sa vazdušnim trapom: zamjena vazdušnih jastuka, dijagnostika kompresora i curenja i kalibracija senzora nivoa.",
      },
    ],
    signsTitle: "Kada treba provjeriti trap",
    signs: [
      "Kuckanje ili lupanje preko neravnina",
      "Auto vuče u stranu ili volan nije prav",
      "Neravnomjerno trošenje guma",
      "Ljuljanje i „plivanje“ u krivinama",
      "Vibracije u volanu",
      "Zujanje koje raste sa brzinom",
      "Auto „ponire“ pri kočenju",
      "Vozilo se spušta preko noći (vazdušni trap)",
    ],
    stepsTitle: "Kako radimo",
    steps: [
      "Razgovor o simptomima i probna vožnja",
      "Pregled na dizalici i provjera svih zglobova i ležajeva",
      "Ponuda sa prioritetima — šta je hitno, a šta može da sačeka",
      "Zamjena djelova, kalibracije po potrebi i preporuka za geometriju",
    ],
    note: "Nakon radova na trapu i upravljanju uvijek preporučujemo podešavanje geometrije točkova.",
  },
  en: {
    title: "Suspension and steering",
    lead:
      "The suspension keeps the wheels on the road — steering, braking, comfort and tyre wear all depend on it. We find the real cause of play, knocking or instability and replace only what is actually worn.",
    hero: { src: "/services/suspension-strut.jpg", alt: "Suspension with the wheel off — air strut, hub and brake disc" },
    cardsTitle: "What we do",
    cards: [
      {
        title: "Suspension diagnosis",
        text: "Inspection on the lift, checking for play with a pry bar and a road test — to find the exact source of the noise instead of replacing parts at random.",
      },
      {
        title: "Shock absorbers and springs",
        text:
          "Worn shocks lengthen braking distances and reduce stability in corners. We replace them in pairs per axle together with top mounts and bump stops, and broken springs straight away.",
      },
      {
        title: "Control arms, bushes and ball joints",
        text:
          "Replacing control arms, bushes and ball joints. Bushes are tightened with the car's weight on its wheels so the rubber isn't twisted and doesn't crack early.",
      },
      {
        title: "Steering",
        text: "Track rods and track-rod ends, gaiters, the steering rack (play, leaks) and power-steering checks. Wheel alignment is required after replacing a track rod.",
      },
      {
        title: "Wheel bearings and anti-roll bar",
        text: "A wheel bearing sounds like a hum that rises with speed; anti-roll bar bushes and drop links like knocking over bumps. We replace them and check the ABS sensors.",
      },
      {
        title: "Air suspension",
        text:
          "Audi A6 allroad, A8, Q7, VW Touareg and other air-suspension cars: air spring replacement, compressor and leak diagnosis, and level-sensor calibration.",
      },
    ],
    signsTitle: "When to have the suspension checked",
    signs: [
      "Knocking or clunking over bumps",
      "The car pulls to one side or the steering wheel is off-centre",
      "Uneven tyre wear",
      "Body roll and a “floating” feel in corners",
      "Vibration through the steering wheel",
      "A hum that rises with speed",
      "The nose dives under braking",
      "The car sinks overnight (air suspension)",
    ],
    stepsTitle: "How we work",
    steps: [
      "We talk through the symptoms and road-test the car",
      "Inspection on the lift, checking every joint and bearing",
      "A quote with priorities — what is urgent and what can wait",
      "Parts replacement, calibrations if needed and an alignment recommendation",
    ],
    note: "After suspension or steering work we always recommend a wheel alignment.",
  },
};

// ---------------------------------------------------------------- Kočioni sistem
export const KOCNICE: Record<Lang, ServiceContent> = {
  sr: {
    title: "Kočioni sistem — servis i popravka",
    lead:
      "Kočnice su najvažniji sigurnosni sistem u vozilu. Mijenjamo diskove i pločice, servisiramo čeljusti, mijenjamo kočionu tečnost i radimo sa elektronskom parkirnom kočnicom i ABS/ESP sistemom — uz dijagnostiku i završni test.",
    hero: { src: "/services/brakes-audi-ceramic.jpg", alt: "Audi keramički kočioni disk i čeljust (foto: serjan midili / Unsplash)" },
    cardsTitle: "Šta radimo",
    cards: [
      {
        title: "Diskovi i pločice",
        text:
          "Mjerimo debljinu diskova i pločica i mijenjamo ih u paru po osovini. Pri zamjeni čistimo i podmazujemo vodilice i nosače, a senzor habanja mijenjamo kad je potrebno.",
      },
      {
        title: "Čeljusti i vodilice",
        text:
          "Zaribane vodilice ili klip čeljusti uzrokuju neravnomjerno trošenje, pregrijavanje i vučenje u stranu. Servisiramo ili mijenjamo čeljusti.",
      },
      {
        title: "Kočiona tečnost",
        text:
          "Tečnost vremenom upija vlagu, pa joj opada tačka ključanja i kočnice mogu „omekšati“ pri jačem kočenju. Provjeravamo je i mijenjamo uz odzračivanje — kod vozila sa ABS-om i procedurom preko dijagnostike gdje je propisano.",
      },
      {
        title: "Elektronska parkirna kočnica (EPB)",
        text:
          "Za zamjenu zadnjih pločica EPB mora u servisni režim — motori čeljusti se otvaraju dijagnostikom, a nakon zamjene radimo osnovno podešavanje. Rješavamo i greške motora, kablova i modula EPB.",
      },
      {
        title: "ABS / ESP i senzori",
        text: "Dijagnostika lampica ABS, ESP i kočnica i zamjena djelova uz kodiranje gdje je potrebno.",
        items: [
          "Senzori brzine točkova",
          "Prekidač kočnice i stop svjetla",
          "ABS modul — online kodiranje nakon zamjene",
          "Senzor ugla volana",
        ],
      },
      {
        title: "Ručna kočnica i doboši",
        text: "Podešavanje mehaničke ručne kočnice i sajli i servis zadnjih doboš kočnica kod vozila koja ih imaju.",
      },
    ],
    signsTitle: "Znakovi da kočnice treba provjeriti",
    signs: [
      "Škripanje ili cviljenje pri kočenju",
      "Metalni zvuk struganja — pločice istrošene do kraja",
      "Vibracije volana ili pedale pri kočenju",
      "Auto vuče u stranu pri kočenju",
      "Pedala je meka ili ide preduboko",
      "Upaljena lampica kočnica, ABS, ESP ili EPB",
      "Jedan točak je vreliji od ostalih ili se osjeti miris pregrijanih kočnica",
      "Duži put kočenja nego ranije",
    ],
    stepsTitle: "Kako radimo",
    steps: [
      "Probna vožnja i pregled na dizalici",
      "Mjerenje diskova i pločica i provjera kočione tečnosti",
      "Ponuda prije početka radova",
      "Zamjena djelova, odzračivanje i EPB/ABS procedure dijagnostikom",
      "Završni test kočenja",
    ],
    note: "Diskove i pločice uvijek mijenjamo u paru na istoj osovini — da kočenje ostane ravnomjerno.",
    figures: [
      { src: "/services/brakes-disc.jpg", alt: "Kočioni disk i čeljust" },
    ],
  },
  en: {
    title: "Brake system — service and repair",
    lead:
      "Brakes are the most important safety system in a car. We replace discs and pads, service calipers, change brake fluid and work with electronic parking brakes and ABS/ESP — with diagnostics and a final brake test.",
    hero: { src: "/services/brakes-audi-ceramic.jpg", alt: "Audi ceramic brake disc and caliper (photo: serjan midili / Unsplash)" },
    cardsTitle: "What we do",
    cards: [
      {
        title: "Discs and pads",
        text:
          "We measure disc and pad thickness and replace them in pairs per axle. Slides and carriers are cleaned and greased, and the wear sensor is replaced when needed.",
      },
      {
        title: "Calipers and slides",
        text: "Seized slides or caliper pistons cause uneven wear, overheating and pulling to one side. We service or replace calipers.",
      },
      {
        title: "Brake fluid",
        text:
          "Brake fluid absorbs moisture over time, its boiling point drops and the brakes can go soft under hard braking. We test it and replace it with bleeding — on ABS cars with the diagnostic procedure where specified.",
      },
      {
        title: "Electronic parking brake (EPB)",
        text:
          "To replace rear pads the EPB has to be put into service mode — the caliper motors are retracted with diagnostics, and a basic setting is run afterwards. We also fix EPB motor, wiring and module faults.",
      },
      {
        title: "ABS / ESP and sensors",
        text: "Diagnosing ABS, ESP and brake warning lights and replacing parts with coding where required.",
        items: ["Wheel speed sensors", "Brake pedal switch and brake lights", "ABS module — online coding after replacement", "Steering angle sensor"],
      },
      {
        title: "Handbrake and drums",
        text: "Adjusting mechanical handbrakes and cables and servicing rear drum brakes on cars that have them.",
      },
    ],
    signsTitle: "Signs your brakes need checking",
    signs: [
      "Squealing or squeaking when braking",
      "Metallic grinding — pads worn down completely",
      "Vibration through the steering wheel or pedal when braking",
      "The car pulls to one side under braking",
      "A soft or long brake pedal",
      "Brake, ABS, ESP or EPB warning light on",
      "One wheel is hotter than the others or a smell of hot brakes",
      "Longer stopping distances than before",
    ],
    stepsTitle: "How we work",
    steps: [
      "Road test and inspection on the lift",
      "Measuring discs and pads and testing the brake fluid",
      "A quote before any work starts",
      "Parts replacement, bleeding and EPB/ABS procedures with diagnostics",
      "Final brake test",
    ],
    note: "Discs and pads are always replaced in pairs on the same axle — so braking stays even.",
    figures: [
      { src: "/services/brakes-disc.jpg", alt: "Brake disc and caliper" },
    ],
  },
};

// ---------------------------------------------------------------- Hlađenje motora
export const HLADJENJE_MOTORA: Record<Lang, ServiceContent> = {
  sr: {
    title: "Hlađenje motora — servis i popravka",
    lead:
      "Sistem hlađenja drži motor na radnoj temperaturi. Pregrijavanje za nekoliko minuta može oštetiti glavu motora i zaptivku glave, a motor koji se ne zagrije troši više i brže se haba. Pronalazimo uzrok — curenje, termostat, pumpu, ventilator ili senzor — i popravljamo ga po fabričkoj proceduri.",
    hero: { src: "/services/hero-engine-cooling.jpg", alt: "Sistem hlađenja motora" },
    cardsTitle: "Šta radimo",
    cards: [
      {
        title: "Dijagnostika pregrijavanja i curenja",
        text:
          "Test pritiska sistema i poklopca posude, pronalaženje curenja i očitavanje grešaka i mjernih vrijednosti temperature dijagnostikom — da nađemo uzrok, a ne samo da dolijemo antifriz.",
      },
      {
        title: "Termostat i upravljanje temperaturom",
        text:
          "Zamjena klasičnih i elektronski upravljanih termostata, kao i modula za upravljanje temperaturom na TSI/TFSI motorima (EA888) — čest izvor curenja na novijim VAG vozilima.",
      },
      {
        title: "Pumpa vode",
        text:
          "Mehaničke i električne pumpe vode, uključujući pomoćne pumpe za grijanje i hlađenje turbine. Gdje pumpu pokreće zupčasti kaiš, mijenjamo je zajedno sa razvodom.",
      },
      {
        title: "Hladnjak, crijeva i posuda",
        text: "Zamjena hladnjaka motora, crijeva, spojnica i posude za antifriz, uz provjeru hladnjaka ulja i EGR hladnjaka kod dizel motora.",
      },
      {
        title: "Ventilator i elektrika",
        text:
          "Provjera ventilatora hladnjaka i njegovog upravljanja — modul ventilatora, osigurači, konektori i ožičenje — i senzora temperature rashladne tečnosti.",
      },
      {
        title: "Antifriz i odzračivanje",
        text:
          "Zamjena ili ispiranje antifriza po fabričkoj specifikaciji (G12/G12++/G13) i odzračivanje sistema — na novijim VAG motorima uz pokretanje pumpi preko dijagnostike.",
      },
    ],
    signsTitle: "Znakovi problema sa hlađenjem",
    signs: [
      "Kazaljka temperature ide iznad 90 °C ili se pali lampica",
      "Nivo antifriza stalno opada ili ima mrlja ispod auta",
      "Slatkast miris ili para ispod haube",
      "Slabo grijanje u kabini",
      "Ventilator radi stalno — ili se nikad ne uključi",
      "Motor se sporo zagrijava zimi",
      "Bijeli dim iz auspuha uz gubitak antifriza",
      "Greške vezane za termostat ili temperaturu motora",
    ],
    stepsTitle: "Kako radimo",
    steps: [
      "Provjera nivoa i stanja antifriza i test pritiska sistema",
      "Dijagnostika: greške, temperature, rad pumpi i ventilatora",
      "Ponuda i zamjena neispravnih djelova",
      "Punjenje, odzračivanje i provjera radne temperature probnom vožnjom",
    ],
    note: "Ne otvarajte posudu za antifriz dok je motor vruć — sistem je pod pritiskom. Ako temperatura raste, zaustavite vozilo i pozovite nas.",
    figures: [
      {
        src: "/services/cooling-q5-front.jpg",
        alt: "Audi Q5 sa skinutim prednjim dijelom — pristup hladnjaku i ventilatoru",
        caption: "Audi Q5: skinut prednji dio radi pristupa hladnjaku i ventilatoru.",
      },
      {
        src: "/services/cooling-fan-test.jpg",
        alt: "Mjerenje na ventilatoru hladnjaka multimetrom",
        caption: "Provjera ventilatora hladnjaka multimetrom prije zamjene.",
      },
    ],
  },
  en: {
    title: "Engine cooling — service and repair",
    lead:
      "The cooling system keeps the engine at operating temperature. Overheating can damage the cylinder head and head gasket within minutes, while an engine that never warms up uses more fuel and wears faster. We find the cause — a leak, thermostat, pump, fan or sensor — and repair it to the factory procedure.",
    hero: { src: "/services/hero-engine-cooling.jpg", alt: "Engine cooling system" },
    cardsTitle: "What we do",
    cards: [
      {
        title: "Overheating and leak diagnosis",
        text:
          "Pressure-testing the system and the expansion-tank cap, finding leaks and reading fault codes and temperature values with diagnostics — to find the cause, not just top up the coolant.",
      },
      {
        title: "Thermostat and thermal management",
        text:
          "Replacing conventional and electronically controlled thermostats, and the thermal management module on TSI/TFSI engines (EA888) — a common source of leaks on newer VAG cars.",
      },
      {
        title: "Water pump",
        text:
          "Mechanical and electric water pumps, including auxiliary pumps for cabin heating and turbo cooling. Where the pump is driven by the timing belt, we replace it together with the belt kit.",
      },
      {
        title: "Radiator, hoses and expansion tank",
        text: "Replacing the radiator, hoses, connectors and expansion tank, plus checking the oil cooler and the EGR cooler on diesel engines.",
      },
      {
        title: "Fan and electrics",
        text: "Checking the radiator fan and its control — fan module, fuses, connectors and wiring — and the coolant temperature sensors.",
      },
      {
        title: "Coolant and bleeding",
        text:
          "Changing or flushing coolant to the factory specification (G12/G12++/G13) and bleeding the system — on newer VAG engines with the pumps run through diagnostics.",
      },
    ],
    signsTitle: "Signs of a cooling problem",
    signs: [
      "The temperature gauge climbs above 90 °C or a warning light comes on",
      "The coolant level keeps dropping or there are puddles under the car",
      "A sweet smell or steam from under the bonnet",
      "Weak cabin heating",
      "The fan runs all the time — or never switches on",
      "The engine is slow to warm up in winter",
      "White exhaust smoke together with coolant loss",
      "Fault codes for the thermostat or engine temperature",
    ],
    stepsTitle: "How we work",
    steps: [
      "Checking coolant level and condition and pressure-testing the system",
      "Diagnostics: fault codes, temperatures, pump and fan operation",
      "A quote and replacement of faulty parts",
      "Filling, bleeding and checking operating temperature on a road test",
    ],
    note: "Never open the coolant tank while the engine is hot — the system is under pressure. If the temperature rises, stop the car and call us.",
    figures: [
      {
        src: "/services/cooling-q5-front.jpg",
        alt: "Audi Q5 with the front end removed — access to the radiator and fan",
        caption: "Audi Q5: front end removed for access to the radiator and fan.",
      },
      { src: "/services/cooling-fan-test.jpg", alt: "Testing the radiator fan with a multimeter", caption: "Testing the radiator fan with a multimeter before replacement." },
    ],
  },
};

// ---------------------------------------------------------------- Klima uređaj (A/C)
export const KLIMA: Record<Lang, ServiceContent> = {
  sr: {
    title: "Klima uređaj (A/C) — servis i popravka",
    lead:
      "Dopuna i zamjena gasa, zamjena kompresora, otklanjanje curenja i dijagnostika — da klima ponovo hladi kako treba. Servisiramo klima sisteme sa gasom R134a, uz dijagnostiku elektronike i upravljanja klimom.",
    hero: { src: "/services/hero-cooling.jpg", alt: "Šema klima sistema u vozilu" },
    cardsTitle: "Šta radimo",
    cards: [
      {
        title: "Servis klime i punjenje gasa",
        text:
          "Izvlačenje starog gasa, vakumiranje i test nepropusnosti, pa punjenje gasa R134a i ulja po fabričkoj količini za vaš model. Mašina sama mjeri količine i ispisuje izvještaj.",
      },
      {
        title: "Pronalaženje i popravka curenja",
        text: "UV bojom i detektorom pronalazimo curenje, pa mijenjamo O-ringove, cijevi, ventile i servisne priključke.",
      },
      {
        title: "Kompresor klime",
        text:
          "Dijagnostika i zamjena kompresora i magnetne spojnice. Kod kompresora sa regulacionim ventilom mjerimo struju ventila dijagnostikom. Nakon zaribanog kompresora sistem se ispira i mijenjaju se sušač i ekspanzioni ventil — inače novi kompresor brzo strada.",
      },
      {
        title: "Kondenzator, isparivač i ventili",
        text: "Zamjena kondenzatora, isparivača, sušača (filter-dehidratora), ekspanzionog ventila i cijevi klime.",
      },
      {
        title: "Elektrika i upravljanje klimom",
        text: "Senzor pritiska, ventilator kondenzatora, klima panel i elektrika klime.",
        items: [
          "Očitavanje grešaka i mjernih vrijednosti klime",
          "Adaptacija servo motora klapni (raspodjela vazduha, temperatura)",
          "Kada se klima ne pali — npr. stalno A/C OFF",
        ],
      },
      {
        title: "Kabinski filter i dezinfekcija",
        text: "Zamjena kabinskog filtera i dezinfekcija isparivača i kanala — protiv neprijatnih mirisa, vlage i magljenja stakala.",
      },
    ],
    info: {
      title: "Zašto klima prestane da hladi",
      paragraphs: [
        "I ispravan sistem vremenom izgubi dio gasa, pa hladi sve slabije. Zato preporučujemo servis klime na svake 2 godine — prije ljeta.",
        "Ako klima uopšte ne radi, gas ne treba dopunjavati naslijepo. Nedostatak gasa znači curenje, a bez dovoljno gasa kompresor radi bez dovoljno ulja i može se oštetiti. Prvo tražimo uzrok, pa tek onda punimo.",
      ],
    },
    signsTitle: "Kada treba provjeriti klimu",
    signs: [
      "Klima ne hladi ili hladi slabo",
      "Hladi, pa nakon nekog vremena prestane",
      "Neprijatan miris iz ventilacije",
      "Zvuk ili lupanje pri uključenju klime",
      "Stakla se magle i kad je klima uključena",
      "Klima se ne pali ili stalno pokazuje A/C OFF",
      "Tragovi ulja na cijevima i priključcima klime",
    ],
    stepsTitle: "Kako radimo",
    steps: [
      "Mjerenje temperature na ventilacijama i radnih pritisaka",
      "Očitavanje grešaka i vrijednosti klime dijagnostikom",
      "Test nepropusnosti i pronalaženje curenja",
      "Popravka, vakumiranje i punjenje po fabričkoj količini",
      "Završna provjera rada klime",
    ],
    note: "Količina gasa i ulja zavisi od modela — podatak čitamo sa naljepnice u motornom prostoru ili iz fabričke dokumentacije.",
    figures: [
      { src: "/galerija/radionica/09.jpg", alt: "Servis klime na Škodi Superb u našoj radionici", caption: "Servis A/C sistema — Škoda Superb." },
      {
        src: "/galerija/radionica/16.jpg",
        alt: "Naša mašina za servis klime",
        caption: "Naša mašina za servis klime — vakumiranje, test nepropusnosti i punjenje po fabričkoj količini.",
      },
      { src: "/services/ac-compressor-car.jpg", alt: "Novi kompresor klime ugrađen na vozilo", caption: "Novi kompresor klime nakon ugradnje." },
      { src: "/services/ac-compressor-label.jpg", alt: "Kompresor klime VW AG — fabrička oznaka", caption: "Dijagnostika zaribanog kompresora klime." },
    ],
  },
  en: {
    title: "Air conditioning (A/C) — service and repair",
    lead:
      "Recharging and replacing refrigerant, compressor replacement, leak repair and diagnostics — so your A/C cools properly again. We service R134a systems, including diagnostics of the A/C electronics and controls.",
    hero: { src: "/services/hero-cooling.jpg", alt: "Diagram of a vehicle A/C system" },
    cardsTitle: "What we do",
    cards: [
      {
        title: "A/C service and recharge",
        text:
          "Recovering the old refrigerant, vacuum and leak test, then recharging with R134a and oil to the factory quantity for your model. The machine measures the quantities and prints a report.",
      },
      {
        title: "Finding and fixing leaks",
        text: "We locate leaks with UV dye and a detector, then replace O-rings, pipes, valves and service ports.",
      },
      {
        title: "A/C compressor",
        text:
          "Diagnosing and replacing compressors and magnetic clutches. On compressors with a control valve we measure the valve current with diagnostics. After a seized compressor the system is flushed and the drier and expansion valve are replaced — otherwise the new compressor fails quickly.",
      },
      {
        title: "Condenser, evaporator and valves",
        text: "Replacing the condenser, evaporator, receiver-drier, expansion valve and A/C pipes.",
      },
      {
        title: "A/C electrics and controls",
        text: "Pressure sensor, condenser fan, climate control panel and A/C wiring.",
        items: [
          "Reading A/C fault codes and live values",
          "Adapting flap servo motors (air distribution, temperature)",
          "When the A/C won't switch on — e.g. stuck on A/C OFF",
        ],
      },
      {
        title: "Cabin filter and disinfection",
        text: "Cabin filter replacement and disinfection of the evaporator and ducts — against bad smells, moisture and misting windows.",
      },
    ],
    info: {
      title: "Why the A/C stops cooling",
      paragraphs: [
        "Even a healthy system slowly loses some refrigerant and cools less and less. That's why we recommend an A/C service every 2 years — before summer.",
        "If the A/C doesn't work at all, it shouldn't be topped up blindly. Missing refrigerant means a leak, and without enough refrigerant the compressor runs short of oil and can be damaged. We find the cause first and only then recharge.",
      ],
    },
    signsTitle: "When to have the A/C checked",
    signs: [
      "The A/C doesn't cool or cools weakly",
      "It cools, then stops after a while",
      "A bad smell from the vents",
      "Noise or knocking when the A/C switches on",
      "Windows mist up even with the A/C on",
      "The A/C won't switch on or shows A/C OFF",
      "Oil traces on A/C pipes and connections",
    ],
    stepsTitle: "How we work",
    steps: [
      "Measuring vent temperature and operating pressures",
      "Reading A/C fault codes and values with diagnostics",
      "Leak test and leak detection",
      "Repair, vacuum and recharge to the factory quantity",
      "Final A/C performance check",
    ],
    note: "Refrigerant and oil quantities depend on the model — we read them from the label in the engine bay or from the factory documentation.",
    figures: [
      { src: "/galerija/radionica/09.jpg", alt: "A/C service on a Škoda Superb in our workshop", caption: "A/C system service — Škoda Superb." },
      {
        src: "/galerija/radionica/16.jpg",
        alt: "Our A/C service machine",
        caption: "Our A/C service machine — vacuum, leak test and recharge to the factory quantity.",
      },
      { src: "/services/ac-compressor-car.jpg", alt: "New A/C compressor fitted to a car", caption: "New A/C compressor after fitting." },
      { src: "/services/ac-compressor-label.jpg", alt: "VW AG A/C compressor — factory label", caption: "Diagnosing a seized A/C compressor." },
    ],
  },
};

// ---------------------------------------------------------------- Auto elektrika i elektronika
export const ELEKTRIKA: Record<Lang, ServiceContent> = {
  sr: {
    title: "Auto elektrika i elektronika",
    lead:
      "Moderni VW, Audi, Škoda, SEAT i Cupra imaju desetine upravljačkih jedinica povezanih mrežom. Kvar jednog kabla, konektora ili mase može izazvati lampice, greške u više modula ili auto koji ne pali. Električne kvarove tražimo mjerenjem i fabričkim šemama — umjesto da nasumično mijenjamo djelove.",
    hero: { src: "/services/hero-electrics.jpg", alt: "Spiralni kabl volana (clock spring) skinut radi popravke" },
    cardsTitle: "Šta radimo",
    cards: [
      {
        title: "Komunikacija i CAN mreža",
        text:
          "Kada moduli „ne vide“ jedni druge — greške komunikacije, auto koji ne pali ili se ponaša nelogično. Mjerimo CAN liniju, napajanje i masu i pronalazimo modul ili kabl koji ruši mrežu.",
      },
      {
        title: "Airbag i spiralni kabl volana",
        text:
          "Lampica airbaga, neispravni konektori ispod sjedišta, spiralni kabl (clock spring) i komande na volanu. Zamjena i programiranje airbag modula nakon kvara ili udesa.",
      },
      {
        title: "Kablovi, konektori i mase",
        text:
          "Oštećeni snopovi kablova (trenje, vlaga, glodari), oksidisani konektori i loše mase — uzrok velikog broja „nemogućih“ kvarova. Popravljamo instalaciju i konektore po fabričkim šemama.",
      },
      {
        title: "Paljenje, akumulator i punjenje",
        text: "Auto ne pali ili sporo vergla, akumulator se prazni, alternator ne puni. Mjerimo potrošnju u mirovanju i provjeravamo anlaser, alternator i mase.",
        items: ["Mjerenje struje curenja (prazni se akumulator)", "Anlaser, alternator i regulator punjenja", "Registracija i kodiranje novog akumulatora"],
      },
      {
        title: "Svjetla, senzori i asistenti",
        text: "Farovi i svjetla, prekidač kočnice, parking senzori, kamera i asistent dugih svjetala, senzori ABS-a i ugla volana.",
      },
      {
        title: "Komfor i oprema",
        text: "Podizači stakala i njihova adaptacija, centralna brava, retrovizori, grijanje sjedišta, eCall i ostali komforni sistemi.",
      },
    ],
    signsTitle: "Kada se obratiti",
    signs: [
      "Upaljena lampica airbaga, ABS-a ili motora",
      "Auto ne pali, ili pali tek iz više pokušaja",
      "Akumulator se prazni preko noći",
      "Više grešaka u različitim modulima odjednom",
      "Ne rade svjetla, stakla, brava ili komande na volanu",
      "Rad u „limp“ režimu nakon popravke ili udesa",
      "Kvar se javlja povremeno — po vlazi, toploti ili na neravninama",
    ],
    stepsTitle: "Kako radimo",
    steps: [
      "Očitavanje svih upravljačkih jedinica i analiza grešaka",
      "Fabrička šema za konkretno vozilo (ELSA)",
      "Mjerenje napona, mase i signala multimetrom i osciloskopom",
      "Popravka kabla, konektora ili zamjena modula uz kodiranje",
      "Brisanje grešaka i provjera rada",
    ],
    note: "Povremeni električni kvarovi traže više vremena za dijagnostiku — zato je važno da nam opišete kada i kako se kvar javlja.",
    figures: [
      { src: "/services/el-clock-spring-pcb.jpg", alt: "Elektronika spiralnog kabla volana na VW Passatu B8", caption: "Popravka spiralnog kabla volana — VW Passat B8." },
      { src: "/services/el-airbag-connector.jpg", alt: "Airbag konektor ispod sjedišta na VW Golfu 7", caption: "Airbag konektor ispod sjedišta — VW Golf 7." },
      { src: "/services/el-audi-a6-measure.jpg", alt: "Mjerenje na kameri asistenta svjetala, Audi A6", caption: "Mjerenje na kameri asistenta dugih svjetala — Audi A6." },
    ],
  },
  en: {
    title: "Auto electrics and electronics",
    lead:
      "Modern VW, Audi, Škoda, SEAT and Cupra cars have dozens of networked control units. One faulty wire, connector or ground can cause warning lights, faults in several modules or a car that won't start. We find electrical faults by measuring and with factory wiring diagrams — instead of replacing parts at random.",
    hero: { src: "/services/hero-electrics.jpg", alt: "Steering wheel clock spring removed for repair" },
    cardsTitle: "What we do",
    cards: [
      {
        title: "Communication and CAN bus",
        text:
          "When modules can't “see” each other — communication faults, a car that won't start or behaves erratically. We measure the CAN lines, power and ground and find the module or wire bringing the network down.",
      },
      {
        title: "Airbag and clock spring",
        text:
          "Airbag warning light, faulty connectors under the seats, the clock spring and steering-wheel controls. Replacing and programming airbag control units after a fault or an accident.",
      },
      {
        title: "Wiring, connectors and grounds",
        text:
          "Damaged looms (chafing, moisture, rodents), corroded connectors and poor grounds — the cause of many “impossible” faults. We repair wiring and connectors to the factory diagrams.",
      },
      {
        title: "Starting, battery and charging",
        text: "No start or slow cranking, a battery that goes flat, an alternator that doesn't charge. We measure parasitic drain and check the starter, alternator and grounds.",
        items: ["Parasitic drain measurement (flat battery)", "Starter, alternator and charge regulator", "Registering and coding a new battery"],
      },
      {
        title: "Lights, sensors and assistants",
        text: "Headlights and lamps, brake light switch, parking sensors, the camera and main-beam assist, ABS and steering-angle sensors.",
      },
      {
        title: "Comfort and equipment",
        text: "Window regulators and their adaptation, central locking, mirrors, seat heating, eCall and other comfort systems.",
      },
    ],
    signsTitle: "When to come in",
    signs: [
      "Airbag, ABS or engine warning light on",
      "The car won't start, or only after several attempts",
      "The battery goes flat overnight",
      "Several faults in different modules at once",
      "Lights, windows, locking or steering-wheel controls not working",
      "Limp mode after a repair or an accident",
      "Intermittent faults — with damp, heat or over bumps",
    ],
    stepsTitle: "How we work",
    steps: [
      "Reading every control unit and analysing the faults",
      "Factory wiring diagram for the exact car (ELSA)",
      "Measuring voltage, ground and signals with a multimeter and oscilloscope",
      "Repairing the wire or connector, or replacing the module with coding",
      "Clearing faults and checking operation",
    ],
    note: "Intermittent electrical faults take longer to diagnose — so it helps a lot if you tell us when and how the fault appears.",
    figures: [
      { src: "/services/el-clock-spring-pcb.jpg", alt: "Clock spring electronics on a VW Passat B8", caption: "Clock spring repair — VW Passat B8." },
      { src: "/services/el-airbag-connector.jpg", alt: "Airbag connector under the seat on a VW Golf 7", caption: "Airbag connector under the seat — VW Golf 7." },
      { src: "/services/el-audi-a6-measure.jpg", alt: "Measuring at the main-beam assist camera, Audi A6", caption: "Measuring at the main-beam assist camera — Audi A6." },
    ],
  },
};

// ---------------------------------------------------------------- Ubrizgavanje i dizel sistemi
export const UBRIZGAVANJE: Record<Lang, ServiceContent> = {
  sr: {
    title: "Ubrizgavanje goriva i dizel sistemi",
    lead:
      "Brizgaljke, pumpa visokog pritiska i regulacija pritiska goriva određuju kako motor pali, vuče i koliko troši. Kvarove dijagnostikujemo mjerenjem i testovima — povrata, pritiska i električnih vrijednosti — da se ne mijenjaju skupi djelovi bez potrebe.",
    hero: { src: "/services/hero-injection.jpg", alt: "Dizel brizgaljke izvađene radi provjere" },
    cardsTitle: "Šta radimo",
    cards: [
      {
        title: "Dijagnostika brizgaljki",
        text:
          "Test povrata (back-leak), korekcije količine po cilindrima i električno mjerenje brizgaljki — da tačno znamo koja je neispravna, umjesto da se mijenja cijeli set.",
        items: ["Common rail — magnetne i piezo brizgaljke", "TDI i TSI/TFSI motori"],
      },
      {
        title: "Zamjena i kodiranje brizgaljki",
        text: "Zamjena brizgaljki sa novim zaptivkama i upis IMA/IQ koda u upravljačku jedinicu motora, da motor ravnomjerno radi.",
      },
      {
        title: "Pumpa visokog pritiska i rail",
        text:
          "Dijagnostika i zamjena pumpe visokog pritiska, regulatora i senzora pritiska goriva. Nakon kvara pumpe sa metalnim opiljcima sistem se mora očistiti — inače strada i nova pumpa i brizgaljke.",
      },
      {
        title: "Niskopritisni sistem i filter",
        text: "Pumpa u rezervoaru, filter goriva i vazduh u sistemu — uključujući punjenje i odzračivanje sistema nakon zamjene filtera.",
      },
      {
        title: "Grijači i paljenje",
        text: "Grijači (svjećice) kod dizela i njihovo upravljanje, a kod benzinaca svjećice i bobine — uzroci teškog paljenja i neravnog rada.",
      },
      {
        title: "Adaptacije nakon popravke",
        text: "Adaptacija regulatora pritiska goriva, kodiranje brizgaljki i osnovna podešavanja preko dijagnostike, po fabričkoj proceduri.",
      },
    ],
    signsTitle: "Znakovi kvara",
    signs: [
      "Teško paljenje — naročito na hladno ili na toplo",
      "Neravan rad u leru i trzanje",
      "Crni ili bijeli dim iz auspuha",
      "Gubitak snage i rad u „limp“ režimu",
      "Motor se gasi u leru",
      "Povećana potrošnja goriva",
      "Lampica motora ili grijača trepće",
      "Kuckanje iz motora",
    ],
    stepsTitle: "Kako radimo",
    steps: [
      "Očitavanje grešaka i mjernih vrijednosti — pritisak goriva i korekcije po cilindrima",
      "Test povrata i električno mjerenje brizgaljki",
      "Provjera pumpe, filtera i pritiska u niskopritisnom dijelu",
      "Zamjena neispravnih djelova, kodiranje i adaptacije",
      "Probna vožnja i kontrola vrijednosti",
    ],
    note: "Ne vozite dugo sa brizgaljkom koja curi — gorivo može oštetiti klip i motor.",
    figures: [
      { src: "/services/inj-backleak-test.jpg", alt: "Test povrata brizgaljki na VW Passatu B8", caption: "Test povrata brizgaljki — VW Passat B8." },
      { src: "/services/inj-measure.jpg", alt: "Električno mjerenje piezo brizgaljke na VW Golfu 6 1.6 TDI", caption: "Mjerenje piezo brizgaljke — VW Golf 6 1.6 TDI." },
      { src: "/services/inj-multimeter.jpg", alt: "Izmjerena vrijednost brizgaljke na multimetru", caption: "Poređenje vrijednosti brizgaljki multimetrom." },
    ],
  },
  en: {
    title: "Fuel injection and diesel systems",
    lead:
      "Injectors, the high-pressure pump and fuel-pressure control decide how an engine starts, pulls and how much it uses. We diagnose faults by measuring and testing — back-leak, pressure and electrical values — so expensive parts aren't replaced unnecessarily.",
    hero: { src: "/services/hero-injection.jpg", alt: "Diesel injectors removed for testing" },
    cardsTitle: "What we do",
    cards: [
      {
        title: "Injector diagnosis",
        text:
          "Back-leak test, per-cylinder quantity corrections and electrical measurement of the injectors — so we know exactly which one is faulty instead of replacing the whole set.",
        items: ["Common rail — solenoid and piezo injectors", "TDI and TSI/TFSI engines"],
      },
      {
        title: "Injector replacement and coding",
        text: "Replacing injectors with new seals and writing the IMA/IQ code to the engine control unit so the engine runs evenly.",
      },
      {
        title: "High-pressure pump and rail",
        text:
          "Diagnosing and replacing the high-pressure pump, regulators and fuel-pressure sensors. After a pump failure with metal debris the system must be cleaned — otherwise the new pump and injectors fail too.",
      },
      {
        title: "Low-pressure system and filter",
        text: "In-tank pump, fuel filter and air in the system — including priming and bleeding after a filter change.",
      },
      {
        title: "Glow plugs and ignition",
        text: "Diesel glow plugs and their control, and spark plugs and coils on petrol engines — common causes of hard starting and rough running.",
      },
      {
        title: "Adaptations after repairs",
        text: "Fuel-pressure regulator adaptation, injector coding and basic settings via diagnostics, to the factory procedure.",
      },
    ],
    signsTitle: "Signs of a fault",
    signs: [
      "Hard starting — especially when cold or hot",
      "Rough idle and juddering",
      "Black or white exhaust smoke",
      "Loss of power and limp mode",
      "The engine stalls at idle",
      "Higher fuel consumption",
      "Engine or glow-plug light flashing",
      "Knocking from the engine",
    ],
    stepsTitle: "How we work",
    steps: [
      "Reading fault codes and live data — fuel pressure and per-cylinder corrections",
      "Back-leak test and electrical measurement of the injectors",
      "Checking the pump, filter and low-pressure side",
      "Replacing faulty parts, coding and adaptations",
      "Road test and checking the values",
    ],
    note: "Don't drive for long with a leaking injector — fuel can damage the piston and the engine.",
    figures: [
      { src: "/services/inj-backleak-test.jpg", alt: "Injector back-leak test on a VW Passat B8", caption: "Injector back-leak test — VW Passat B8." },
      { src: "/services/inj-measure.jpg", alt: "Electrical measurement of a piezo injector on a VW Golf 6 1.6 TDI", caption: "Measuring a piezo injector — VW Golf 6 1.6 TDI." },
      { src: "/services/inj-multimeter.jpg", alt: "Injector reading on a multimeter", caption: "Comparing injector values with a multimeter." },
    ],
  },
};

// ---------------------------------------------------------------- DPF, EGR i AdBlue
export const DPF_EGR: Record<Lang, ServiceContent> = {
  sr: {
    title: "DPF, EGR i AdBlue — izduvni i emisioni sistem",
    lead:
      "Dizel filter čestica (DPF), EGR ventil i AdBlue (SCR) sistem drže emisiju u granicama — ali kada otkažu, motor gubi snagu, ulazi u „limp“ režim ili kod AdBlue grešaka odbrojava do zabrane paljenja. Pronalazimo uzrok i vraćamo sistem u ispravan rad.",
    hero: { src: "/services/hero-dpf-egr.jpg", alt: "Izduvni sistem i senzori na TDI motoru" },
    cardsTitle: "Šta radimo",
    cards: [
      {
        title: "DPF filter čestica",
        text:
          "Provjera zapunjenosti filtera i senzora diferencijalnog pritiska i temperature, i prinudna regeneracija preko dijagnostike. Prije toga tražimo zašto se filter puni — jer bez toga se problem vraća.",
      },
      {
        title: "EGR ventil i hladnjak",
        text: "Dijagnostika, čišćenje ili zamjena EGR ventila i hladnjaka i adaptacija novog ventila preko dijagnostike.",
      },
      {
        title: "AdBlue / SCR sistem",
        text:
          "Greške efikasnosti SCR-a, NOx senzori, pumpa, grijač i brizgaljka AdBlue-a. Rješavamo i aktivno odbrojavanje do zabrane paljenja na vozilima sa AdBlue-om.",
      },
      {
        title: "Senzori izduvnog sistema",
        text: "Lambda (O2) senzori, NOx senzori, senzori temperature izduvnih gasova i senzor diferencijalnog pritiska DPF-a — mjerenje i zamjena.",
      },
      {
        title: "Usisni sistem i turbo",
        text: "Mjerač protoka vazduha, curenja na usisu i interkuleru i aktuator turbine — česti uzroci dimljenja i punjenja DPF-a.",
      },
      {
        title: "Instalacija i konektori",
        text: "Kablovi kod izduvnog sistema su izloženi toploti; oštećen kabl senzora često izaziva grešku i „limp“ režim. Popravljamo instalaciju po fabričkim šemama.",
      },
    ],
    info: {
      title: "Zašto se DPF puni",
      paragraphs: [
        "Filter čestica se sam čisti (regeneriše) tokom duže vožnje na otvorenom putu. Kratke gradske vožnje prekidaju regeneraciju, pa se filter postepeno puni.",
        "Filter se brže puni i kada motor previše dimi — zbog neispravne brizgaljke, EGR ventila, curenja na usisu ili senzora. Zato prvo otklanjamo uzrok, pa tek onda radimo regeneraciju.",
      ],
    },
    signsTitle: "Znakovi kvara",
    signs: [
      "Upaljena lampica DPF-a, motora ili AdBlue-a",
      "Gubitak snage i rad u „limp“ režimu",
      "Ventilator radi i nakon gašenja motora (regeneracija u toku)",
      "Povećana potrošnja goriva",
      "Poruka o odbrojavanju AdBlue-a",
      "Crni dim ili miris izduvnih gasova",
      "Česte regeneracije DPF-a",
    ],
    stepsTitle: "Kako radimo",
    steps: [
      "Očitavanje grešaka i mjernih vrijednosti (zapunjenost DPF-a, pritisak, temperature, NOx)",
      "Pronalaženje uzroka — brizgaljke, EGR, usis, senzori ili instalacija",
      "Popravka i zamjena neispravnih djelova",
      "Prinudna regeneracija i adaptacije po fabričkoj proceduri",
      "Probna vožnja i provjera vrijednosti",
    ],
    note: "Ne radimo uklanjanje ni isključivanje DPF, EGR i AdBlue sistema — popravljamo ih tako da rade kako je proizvođač predvidio.",
    figures: [
      { src: "/services/dpf-audi-30tdi.jpg", alt: "Motorni prostor Audi A6 3.0 TDI MHEV", caption: "Audi A6 3.0 TDI MHEV — aktivno odbrojavanje AdBlue-a." },
      { src: "/services/dpf-nox-sensor.jpg", alt: "NOx senzor izvađen iz izduvnog sistema", caption: "Zamjena NOx senzora." },
      { src: "/services/dpf-pipe.jpg", alt: "Izduvni sistem i DPF ispod vozila", caption: "Provjera izduvnog sistema i DPF-a ispod vozila." },
      { src: "/services/dpf-live-data.jpg", alt: "Grafici mjernih vrijednosti DPF-a na dijagnostičkom uređaju", caption: "Mjerne vrijednosti DPF-a — VW Golf 7 1.6 TDI." },
    ],
  },
  en: {
    title: "DPF, EGR and AdBlue — exhaust and emissions",
    lead:
      "The diesel particulate filter (DPF), EGR valve and AdBlue (SCR) system keep emissions within limits — but when they fail the engine loses power, goes into limp mode or, with AdBlue faults, counts down to a no-start. We find the cause and get the system working properly again.",
    hero: { src: "/services/hero-dpf-egr.jpg", alt: "Exhaust system and sensors on a TDI engine" },
    cardsTitle: "What we do",
    cards: [
      {
        title: "Diesel particulate filter (DPF)",
        text:
          "Checking soot load and the differential-pressure and temperature sensors, and forced regeneration via diagnostics. First we find out why the filter is clogging — otherwise the problem comes back.",
      },
      {
        title: "EGR valve and cooler",
        text: "Diagnosing, cleaning or replacing the EGR valve and cooler, and adapting a new valve via diagnostics.",
      },
      {
        title: "AdBlue / SCR system",
        text: "SCR efficiency faults, NOx sensors, the AdBlue pump, heater and dosing injector. We also deal with active countdowns to a no-start on AdBlue vehicles.",
      },
      {
        title: "Exhaust sensors",
        text: "Lambda (O2) sensors, NOx sensors, exhaust temperature sensors and the DPF differential-pressure sensor — measurement and replacement.",
      },
      {
        title: "Intake and turbo",
        text: "Air-mass meter, intake and intercooler leaks and the turbo actuator — common causes of smoke and DPF clogging.",
      },
      {
        title: "Wiring and connectors",
        text: "Wiring near the exhaust is exposed to heat; a damaged sensor wire often causes faults and limp mode. We repair wiring to the factory diagrams.",
      },
    ],
    info: {
      title: "Why the DPF clogs",
      paragraphs: [
        "The particulate filter cleans itself (regenerates) during longer drives on the open road. Short city trips interrupt regeneration, so the filter slowly fills up.",
        "It also fills faster when the engine produces too much soot — from a faulty injector, EGR valve, intake leak or sensor. So we fix the cause first, and only then regenerate.",
      ],
    },
    signsTitle: "Signs of a fault",
    signs: [
      "DPF, engine or AdBlue warning light on",
      "Loss of power and limp mode",
      "The fan keeps running after switching off (regeneration in progress)",
      "Higher fuel consumption",
      "An AdBlue countdown message",
      "Black smoke or a strong exhaust smell",
      "Frequent DPF regenerations",
    ],
    stepsTitle: "How we work",
    steps: [
      "Reading fault codes and live data (DPF load, pressure, temperatures, NOx)",
      "Finding the cause — injectors, EGR, intake, sensors or wiring",
      "Repairing and replacing faulty parts",
      "Forced regeneration and adaptations to the factory procedure",
      "Road test and checking the values",
    ],
    note: "We don't remove or disable DPF, EGR or AdBlue systems — we repair them so they work as the manufacturer intended.",
    figures: [
      { src: "/services/dpf-audi-30tdi.jpg", alt: "Engine bay of an Audi A6 3.0 TDI MHEV", caption: "Audi A6 3.0 TDI MHEV — active AdBlue countdown." },
      { src: "/services/dpf-nox-sensor.jpg", alt: "NOx sensor removed from the exhaust", caption: "Replacing a NOx sensor." },
      { src: "/services/dpf-pipe.jpg", alt: "Exhaust system and DPF under the car", caption: "Checking the exhaust and DPF under the car." },
      { src: "/services/dpf-live-data.jpg", alt: "DPF live-data graphs on a diagnostic tablet", caption: "DPF live data — VW Golf 7 1.6 TDI." },
    ],
  },
};
