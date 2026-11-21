import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Bone,
  BookOpen,
  CalendarCheck,
  Dumbbell,
  Footprints,
  GraduationCap,
  HandHeart,
  HeartPulse,
  MapPin,
  MoveVertical,
  PersonStanding,
  Phone,
  Search,
  Sun,
  Clock,
} from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { Hero } from "@/components/site/hero";
import { MarqueeBand } from "@/components/site/marquee";
import { CardMarquee } from "@/components/site/card-marquee";
import { ServicesIndex } from "@/components/site/services-index";
import { Pathway } from "@/components/site/pathway";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getOperatingHours, getSettings } from "@/lib/settings";
import {
  getPublishedExercises,
  getPublishedServices,
  getPublishedTherapists,
} from "@/lib/catalog";
import { DAY_NAMES_SHORT, formatTime12h } from "@/lib/content";
import {
  getReviewSnapshot,
  maybeSyncIfStale,
  reviewAuthorFallback,
  reviewSourceLabel,
} from "@/lib/google-reviews";
import { StarRating } from "./reviews/_components/review-parts";
import { BAKED_REVIEW_EXCERPTS } from "@/lib/baked-content";
import { PUBLIC_LISTINGS_VERIFIED_ON, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: `${SITE.name} — Integrated & Advanced Physiotherapy Centre, Rajamahendravaram`,
  },
  description: SITE.description,
  alternates: { canonical: "/" },
};

const CATEGORY_ICONS: Record<string, typeof Activity> = {
  "neck-upper-back": MoveVertical,
  shoulder: Dumbbell,
  "lower-back-core": HeartPulse,
  "hip-glutes": PersonStanding,
  knee: Bone,
  "ankle-foot": Footprints,
};

async function getHomeData() {
  const [services, allExercises, reviewSnap, therapists] = await Promise.all([
    getPublishedServices(),
    getPublishedExercises(),
    getReviewSnapshot(),
    getPublishedTherapists(),
  ]);
  // Featured rail (same filter/order the direct DB query used).
  const exercises = allExercises.filter((e) => e.featured).slice(0, 6);
  return {
    services,
    exercises,
    exerciseCount: allExercises.length,
    reviewSnap,
    therapistCount: therapists.length,
  };
}

const DAY_FMT = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: SITE.timezone,
});

function formatDay(iso: string): string {
  try {
    return DAY_FMT.format(new Date(iso));
  } catch {
    return iso;
  }
}

export default async function HomePage() {
  const [
    settings,
    hours,
    { services, exercises, exerciseCount, reviewSnap, therapistCount },
  ] = await Promise.all([getSettings(), getOperatingHours(), getHomeData()]);

  // Keep the Google review cache warm when that integration is configured.
  // Never awaited — the page renders from the cache either way.
  void maybeSyncIfStale().catch(() => {});

  const hasReviews = reviewSnap.reviews.length > 0;

  const openDays = hours.filter((h) => h.isOpen);
  const hoursOneLine =
    openDays.length > 0
      ? `${DAY_NAMES_SHORT[openDays[0].dayOfWeek]}–${
          DAY_NAMES_SHORT[openDays[openDays.length - 1].dayOfWeek]
        }, ${openDays[0].sessions
          .map((s) => `${formatTime12h(s.start)} – ${formatTime12h(s.end)}`)
          .join(" & ")}`
      : "Call for current hours";

  const indexServices = services
    .filter((s) => s.featured)
    .map((s) => ({
      id: s.id,
      slug: s.slug,
      name: s.name,
      tagline: s.tagline,
      summary: s.summary,
      imageUrl: s.imageUrl,
      categoryName: s.category?.name ?? null,
    }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    medicalSpecialty: "https://schema.org/PhysicalTherapy",
    name: SITE.name,
    telephone: settings.phonePrimary,
    url: SITE.url,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${settings.address.line1}, ${
        settings.address.line2 ?? ""
      }${settings.address.line3 ? `, ${settings.address.line3}` : ""}`,
      addressLocality: settings.address.city,
      addressRegion: settings.address.state ?? undefined,
      postalCode: settings.address.postcode ?? undefined,
      addressCountry: "IN",
    },
    // Opening hours, ratings and reviews intentionally omitted until verified
    // and/or the authorized Google integration is configured.
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ---------------------------------------------------------- 1. Hero */}
      <Hero
        phoneDisplay={settings.phonePrimaryDisplay}
        phoneHref={`tel:${settings.phonePrimary}`}
        hoursLine={hoursOneLine}
      />

      {/* -------------------------------------------- 2. Gold marquee band */}
      <MarqueeBand
        items={[
          "Outpatient physiotherapy & personalised care",
          "Advanced manual therapy",
          "Dry needling & cupping",
          "IASTM · FDM · BFRT",
          "Sports injury rehabilitation",
          "Neurological rehabilitation",
          "Women's & men's pelvic health",
          "Post-surgical & post-fracture recovery",
          "In-patient & day care",
          "Mission To Make Man Moving",
        ]}
      />

      {/* ----------------------------------------------- 3. Manifesto */}
      <section aria-labelledby="manifesto-heading" className="bg-paper py-20 sm:py-28 lg:py-32">
        <div className="site-container">
          <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
            <div>
              <Reveal>
                <p className="kicker flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-block h-px w-8 bg-clay-deep/60"
                  />
                  An integrated &amp; advanced centre
                </p>
                <h2
                  id="manifesto-heading"
                  className="display-fluid-1 mt-5 font-semibold tracking-tight"
                >
                  Assessment is{" "}
                  <em className="font-display font-medium italic text-clay-deep">
                    half the treatment
                  </em>
                  .
                </h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="drop-cap mt-8 max-w-2xl text-lg leading-[1.75] text-foreground/85 sm:text-xl">
                  Physiotherapy and rehabilitation is more than just the
                  machines and generic exercises. Every pain is different, and
                  so is every person. We master in finding the root cause and
                  then healing from there — a holistic assessment that
                  identifies the triggers, and treatment designed for your
                  specific case.
                </p>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
                  You can walk in directly after an issue or injury — no prior
                  specialist consultation or referral is required. And when
                  recovery needs more than clinic visits, the same team runs
                  dedicated in-patient and day care programmes under one roof.
                </p>
              </Reveal>

              {/* honest index strip — counts of real, published things */}
              <Reveal delay={0.2}>
                <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-primary-foreground/15 bg-primary-foreground/15 sm:grid-cols-4">
                  {[
                    {
                      n: String(services.length).padStart(2, "0"),
                      label: "Care pro\u00ADgrammes",
                    },
                    {
                      n: String(exerciseCount).padStart(2, "0"),
                      label: "Guided ex\u00ADercises",
                    },
                    {
                      n: String(openDays.length).padStart(2, "0"),
                      label: "Days a week",
                    },
                    {
                      n: String(therapistCount).padStart(2, "0"),
                      label: "Physio\u00ADthera\u00ADpists",
                    },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-ink p-5 text-primary-foreground sm:p-5">
                      <dt className="sr-only">{stat.label}</dt>
                      <dd>
                        <span className="font-display text-5xl font-semibold tracking-tight text-clay sm:text-6xl">
                          {stat.n}
                        </span>
                        <span className="mt-2 block text-[10px] font-bold uppercase leading-[1.5] tracking-[0.12em] break-words text-primary-foreground/70 sm:text-[11px]">
                          {stat.label}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            {/* offset editorial photo pair */}
            <div className="relative grid gap-6 sm:grid-cols-2 lg:block">
              <Reveal variant="blur" className="lg:w-[78%]">
                <figure className="group overflow-hidden rounded-3xl border border-border/60 shadow-xl shadow-primary/10">
                  <Image
                    src="/images/photo-inpatient-room.jpg"
                    alt="Illustrative image: a calm Indian clinic patient room prepared for in-patient rehabilitation, with a walking frame beside the bed."
                    width={672}
                    height={504}
                    sizes="(min-width: 1024px) 32vw, (min-width: 640px) 45vw, 90vw"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                  />
                  <figcaption className="bg-card px-4 py-3 text-xs font-medium text-muted-foreground">
                    Calm rooms, close to the therapy floor
                  </figcaption>
                </figure>
              </Reveal>
              <Reveal
                variant="blur"
                delay={0.15}
                className="lg:absolute lg:-bottom-8 lg:right-0 lg:w-[56%]"
              >
                <figure className="group overflow-hidden rounded-3xl border border-border/60 shadow-xl shadow-primary/15 lg:rotate-2">
                  <Image
                    src="/images/photo-gait-training.jpg"
                    alt="Illustrative photo: an Indian therapist supporting an elderly Indian patient practising walking between parallel bars."
                    width={672}
                    height={504}
                    sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 90vw"
                    className="aspect-square w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                  />
                  <figcaption className="bg-card px-4 py-3 text-xs font-medium text-muted-foreground">
                    Supported gait practice
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------- 3b. Why choose Raphael (Q06) */}
      <section aria-labelledby="why-heading" className="py-20 sm:py-28">
        <div className="site-container">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <SectionHeading
                id="why-heading"
                kicker="Why choose Raphael"
                title="Three things we hold ourselves to"
                lede="What distinguishes care at this centre from an ordinary physio clinic — in the clinic's own words."
              />
            </Reveal>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Search,
                n: "01",
                title: "Root-cause-focused assessment & treatment",
                text: "Understanding the problem is an essential part of treating it. Rather than focusing only on where the pain is felt, we look at the bigger picture — your daily activities, lifestyle, movement patterns, medical history, previous injuries and potential triggers — so treatment addresses the problem comprehensively, rather than simply providing temporary relief.",
              },
              {
                icon: HandHeart,
                n: "02",
                title: "Personalised care, comprehensive treatments",
                text: "No two patients are exactly alike, and neither should their treatment be. Raphael combines established physiotherapy methods with a broad range of advanced therapeutic approaches — selected for your condition, age, physical abilities and recovery goals — with the focus on restoring movement, improving function and returning you to everyday activities with confidence.",
              },
              {
                icon: GraduationCap,
                n: "03",
                title: "Continuously evolving expertise",
                text: "Physiotherapy is an evolving healthcare profession. We invest considerable time and resources in professional development and advanced training to keep our clinical approach aligned with current evidence — and follow through with regular progress reviews, appropriate adjustments, follow-up guidance and online consultations that support sustainable recovery.",
              },
            ].map((item, i) => (
              <li key={item.n}>
                <Reveal delay={i * 0.08} className="h-full">
                  <article className="flex h-full flex-col rounded-3xl border border-border/70 bg-card p-6 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-clay/35 bg-gold-soft/60 text-clay-deep">
                        <item.icon className="h-5.5 w-5.5" aria-hidden="true" />
                      </span>
                      <span
                        className="font-display text-3xl font-semibold text-clay-deep/35"
                        aria-hidden="true"
                      >
                        {item.n}
                      </span>
                    </div>
                    <h3 className="mt-5 text-xl font-semibold leading-snug tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------------------------------------- 4. Services index */}
      <section aria-labelledby="services-heading" className="py-20 sm:py-28">
        <div className="site-container">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <SectionHeading
                id="services-heading"
                kicker="What we do"
                title="Clinical care, organised around you"
                lede="Assessment first, then a structured plan — manual therapy, graded exercise, and clear guidance for home."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/services"
                className="btn btn-outline h-11 text-[12px]"
              >
                <span className="btn-sweep" aria-hidden="true" />
                All services
                <ArrowRight className="relative h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="mt-10 sm:mt-14">
            <ServicesIndex services={indexServices} />
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
              The programmes above are the ones patients ask for most — the
              full catalogue of {services.length} services, including women's
              &amp; men's pelvic health, specialist programmes and in-patient
              &amp; day care, is on the services page. Suitability is always
              decided at assessment, never promised in advance.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------- 5. Pathway (dark) */}
      <section aria-labelledby="pathway-heading" className="bg-ink py-20 text-primary-foreground sm:py-28 lg:py-32">
        <div className="site-container grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              id="pathway-heading"
              tone="dark"
              scale="display"
              kicker="How care works"
              title="Five steps, one direction"
              lede="Every programme — outpatient, day care or in-patient — follows the same honest shape. No shortcuts, no surprise stages."
            />
            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/book" className="btn btn-gold h-12 text-[12px]">
                  <span className="btn-sweep" aria-hidden="true" />
                  Start with an assessment
                  <ArrowRight className="relative h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/about"
                  className="btn btn-ghost-ivory h-12 text-[12px]"
                >
                  <span className="btn-sweep" aria-hidden="true" />
                  About the centre
                </Link>
              </div>
            </Reveal>
          </div>
          <div className="pt-2 lg:pt-8">
            <Pathway />
          </div>
        </div>
      </section>

      {/* ------------------------------------- 6. In-patient & day care split */}
      <section aria-labelledby="formats-heading" className="py-20 sm:py-28">
        <div className="site-container">
          <Reveal>
            <SectionHeading
              id="formats-heading"
              kicker="Two formats"
              title="Stay with us, or come for the day"
              lede="Two complementary formats, one team, one therapy floor."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {[
              {
                n: "01",
                icon: BedDouble,
                tag: "Stay with us",
                title: "In-patient stays",
                text: "For people who need daily supported rehabilitation after surgery, stroke, or injury — structured days, monitored progression, and planned discharge home.",
                img: "/images/photo-treatment-room.jpg",
                alt: "Illustrative photo: a treatment area prepared for supervised in-patient rehabilitation.",
                href: "/services/inpatient-daycare-rehabilitation",
                cta: "About the programme",
              },
              {
                n: "02",
                icon: Sun,
                tag: "Come for the day",
                title: "Day care programmes",
                text: "For those stable at home but needing regular, intensive input — attend scheduled sessions through the day, return home in the evening.",
                img: "/images/photo-manual-therapy.jpg",
                alt: "Illustrative photo: hands-on physiotherapy treatment during a day care session.",
                href: "/services/inpatient-daycare-rehabilitation",
                cta: "About the programme",
              },
            ].map((card, i) => (
              <Reveal key={card.n} delay={i * 0.12} variant="blur">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-gradient-to-b from-card via-card to-gold-soft/40 shadow-sm transition-shadow duration-500 hover:shadow-xl hover:shadow-primary/10">
                  <div className="relative h-56 overflow-hidden sm:h-64">
                    <Image
                      src={card.img}
                      alt={card.alt}
                      fill
                      sizes="(min-width: 1024px) 42vw, 90vw"
                      className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent"
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3.5 py-1.5 font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-brand-red backdrop-blur">
                      {card.tag}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <h3 className="flex items-center gap-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                      <card.icon className="h-7 w-7 text-clay-deep" aria-hidden="true" />
                      {card.title}
                    </h3>
                    <p className="mt-3 flex-1 text-base leading-relaxed text-muted-foreground">
                      {card.text}
                    </p>
                    <Link
                      href={card.href}
                      className="link-sweep-red mt-6 inline-flex items-center gap-2 text-sm font-bold text-clay-deep transition-colors hover:text-brand-red"
                    >
                      {card.cta}
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* honest closing note — fills the band, answers the real question */}
          <Reveal delay={0.2}>
            <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-border/70 bg-paper px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Both formats begin with the same assessment — suitability for
                a stay or a day programme is decided by the treating
                physiotherapist, never promised in advance.
              </p>
              <a
                href={`tel:${settings.phonePrimary}`}
                className="link-sweep-red inline-flex shrink-0 items-center gap-2 text-sm font-bold text-brand-red"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Ask us which suits you — {settings.phonePrimaryDisplay}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------- 7. Exercise library rail */}
      <section aria-labelledby="exercises-heading" className="overflow-hidden bg-paper py-20 sm:py-28">
        <div className="site-container">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <SectionHeading
                id="exercises-heading"
                kicker="Exercise library"
                title="Guidance you can take home"
                lede="Therapist-reviewed educational exercises with clear steps, precautions, and shareable pages for family members."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/exercises"
                className="btn btn-outline h-11 text-[12px]"
              >
                <span className="btn-sweep" aria-hidden="true" />
                Browse the library
                <ArrowRight className="relative h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>

        {/* auto-scrolling card rail — no scrollbar; hover pauses the drift,
            hold & drag (mouse / touch) to browse either way */}
        <Reveal delay={0.15} className="mt-10 sm:mt-14">
          <CardMarquee
            ariaLabel="Featured guided exercises — auto-scrolling; hover to pause, drag to browse"
            direction="left"
            speed={30}
            className="px-5 sm:px-8 lg:px-10 xl:px-[max(2.5rem,calc((100vw-72rem)/2))]"
          >
            {exercises.map((exercise) => {
              const Icon =
                (exercise.category && CATEGORY_ICONS[exercise.category.slug]) ||
                Activity;
              return (
                <Link
                  key={exercise.id}
                  href={`/exercises/${exercise.slug}`}
                  className="group flex w-[16.5rem] shrink-0 flex-col rounded-3xl border border-border/70 bg-card p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-clay/60 hover:shadow-xl hover:shadow-primary/10 sm:w-[17.5rem]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-clay/35 bg-gold-soft/60 text-clay-deep transition-colors duration-300 group-hover:border-brand-red group-hover:bg-brand-red group-hover:text-white">
                      <Icon className="h-5.5 w-5.5" aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 text-muted-foreground/50 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-red"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold leading-snug tracking-tight">
                    {exercise.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {exercise.summary.slice(0, 96)}
                    {exercise.summary.length > 96 ? "…" : ""}
                  </p>
                  {exercise.category && (
                    <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-clay-deep">
                      {exercise.category.name}
                    </p>
                  )}
                </Link>
              );
            })}
          </CardMarquee>
        </Reveal>
        <div className="site-container">
          <Reveal delay={0.2}>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              These pages are general educational references — not
              prescriptions. Repetitions and suitability are always set by your
              therapist for your condition.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <Link
              href="/patient-education"
              className="group mt-5 flex items-center gap-4 rounded-2xl border border-clay/40 bg-gold-soft/40 px-5 py-4 transition-all duration-300 hover:border-clay hover:bg-gold-soft/70"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-clay transition-colors duration-300 group-hover:bg-brand-red group-hover:text-white">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-bold text-foreground group-hover:text-primary">
                  Understanding Pain &amp; Healing: The Role of Your Body and
                  Mind
                </span>
                <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                  A short patient-education article from the clinic — why pain
                  is more than physical, and how your body and mindset take
                  part in recovery.
                </span>
              </span>
              <ArrowUpRight
                className="ml-auto h-5 w-5 shrink-0 text-clay-deep transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-red"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------- 7b. Patient FAQs */}
      <section aria-labelledby="faq-heading" className="bg-paper py-20 sm:py-28">
        <div className="site-container grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <SectionHeading
                id="faq-heading"
                kicker="Patient questions"
                title="The five things patients ask us most"
                lede="Straight, patient-friendly answers — reviewed by the clinic's treating physiotherapists."
              />
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                Something else on your mind? Call the centre —{" "}
                <a
                  href={`tel:${settings.phonePrimary}`}
                  className="link-sweep font-bold text-clay-deep"
                >
                  {settings.phonePrimaryDisplay}
                </a>{" "}
                — or walk in during clinic hours; no referral needed.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Accordion type="single" collapsible className="rounded-3xl border border-border/70 bg-card px-5 sm:px-7">
              {[
                {
                  q: "Can pain medication help recovery alongside physiotherapy?",
                  a: "Pain-relieving medication can help manage discomfort and support everyday activity or participation in rehabilitation. Physiotherapy takes a wider approach by examining contributing factors and working to restore movement, strength and function through personalised treatment. Patients should use medicines as advised by their treating healthcare professional.",
                },
                {
                  q: "Can physiotherapy help disc bulges, sciatica and radiating pain?",
                  a: "Yes. Many people with disc-related symptoms, sciatica and radiating pain improve with a carefully selected physiotherapy and rehabilitation programme. We assess the history, movement, symptoms and nerve-related findings before designing treatment. We have helped patients regain function and return to their routines, including people who were exploring surgical options. If an examination indicates a need for medical investigation, we guide the patient accordingly.",
                },
                {
                  q: "What kinds of conditions does Raphael treat?",
                  a: "Raphael cares for muscle, joint, spine, nerve and movement-related concerns, including acute injuries, sprains, strains, joint pain, disc-related symptoms, TMJ problems, sports injuries and rehabilitation after fractures or surgery. We also offer neurological, paediatric, geriatric, women's health, pelvic-floor, cardiopulmonary and other specialised rehabilitation programmes.",
                },
                {
                  q: "Can I visit Raphael directly without seeing a specialist first?",
                  a: "Yes. Patients can walk in for an initial physiotherapy consultation and assessment for pain, injury or movement difficulties. We listen, examine the concern, explain the findings and propose the next step. We coordinate further medical assessment or specialist referral whenever necessary.",
                },
                {
                  q: "Does every patient receive the same exercises or treatment?",
                  a: "No. We begin by understanding your symptoms, medical and lifestyle history, activities, movement and rehabilitation goals. Treatment is selected for your particular condition and may combine hands-on techniques, modern physiotherapy approaches and supervised exercise. We review progress and adjust the plan as recovery develops.",
                },
              ].map((item, i) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${i}`}
                  className="border-border/70 last:border-b-0"
                >
                  <AccordionTrigger className="text-left text-base font-semibold leading-relaxed hover:text-primary hover:no-underline sm:text-lg">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------- 8. Reviews (honest, dark) */}
      <section aria-labelledby="reviews-heading" className="bg-ink py-20 text-primary-foreground sm:py-28 lg:py-32">
        <div className="site-container text-center">
          <Reveal>
            <p
              aria-hidden="true"
              className="font-display text-[7rem] leading-[0.4] text-brand-red/45 sm:text-[9rem]"
            >
              &ldquo;
            </p>
            <p className="kicker mt-6 justify-center text-center text-clay">
              Patient feedback
            </p>
            <h2
              id="reviews-heading"
              className="display-fluid-1 mx-auto mt-5 max-w-3xl font-semibold tracking-tight"
            >
              Our patients review us publicly&nbsp;—{" "}
              <em className="font-display font-medium italic text-clay">
                on Google, Justdial and Lybrate
              </em>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/75 sm:text-lg">
              We keep this space honest. The ratings below were read directly
              from the clinic&apos;s live public listings (checked{" "}
              {PUBLIC_LISTINGS_VERIFIED_ON})&nbsp;— click any one to read the
              reviews where they were written.
            </p>
          </Reveal>

          {/* verified platform ratings — each links to its own listing */}
          <Reveal delay={0.08}>
            <ul className="mt-10 flex flex-wrap items-stretch justify-center gap-3">
              {[
                SITE.publicListings.google,
                SITE.publicListings.justdial,
                SITE.publicListings.lybrate,
              ].map((listing) => (
                <li key={listing.platform}>
                  <a
                    href={listing.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.05] px-5 py-3 transition-colors duration-300 hover:border-clay/50"
                  >
                    <span className="font-display text-2xl font-semibold text-clay">
                      {listing.rating?.toFixed(1)}
                    </span>
                    <span className="flex flex-col items-start text-left">
                      <span className="text-xs font-semibold tracking-tight text-primary-foreground">
                        on {listing.platform}
                      </span>
                      <span className="text-[11px] leading-snug text-primary-foreground/70">
                        {listing.ratingsCount
                          ? `${listing.ratingsCount} ratings on the listing`
                          : "as displayed on the listing"}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {hasReviews && (
          <>
            {/* auto-scrolling review rail — drifts the opposite way to the
                exercise rail; hover pauses, hold & drag to browse */}
            <Reveal delay={0.14} className="mt-10">
              <CardMarquee
                ariaLabel="Patient reviews collected from the clinic's public listings — auto-scrolling; hover to pause, drag to browse"
                direction="right"
                speed={24}
                className="px-5 sm:px-8 lg:px-10 xl:px-[max(2.5rem,calc((100vw-72rem)/2))]"
              >
                {reviewSnap.reviews.map((review) => {
                  const author =
                    review.author ?? reviewAuthorFallback(review.source);
                  const initial =
                    author.trim().charAt(0).toUpperCase() || "P";
                  const when =
                    review.relativeTime ??
                    (review.postedAt ? formatDay(review.postedAt) : null);
                  return (
                    <article
                      key={review.id}
                      className="flex w-[19rem] shrink-0 flex-col rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.05] p-5 transition-colors duration-300 hover:border-clay/50 sm:w-[20rem]"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-clay/15 font-display text-sm font-semibold text-clay"
                        >
                          {initial}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold tracking-tight text-primary-foreground">
                            {author}
                          </p>
                          {when && (
                            <p className="text-xs text-primary-foreground/70">
                              {when}
                            </p>
                          )}
                        </div>
                        <StarRating
                          tone="dark"
                          value={review.rating}
                          labelPrefix="Rated"
                        />
                      </div>
                      {review.text && (
                        <p className="mt-3 line-clamp-5 whitespace-pre-line text-sm leading-relaxed text-primary-foreground/85">
                          {review.text}
                        </p>
                      )}
                      <div className="mt-auto pt-3 text-right">
                        <a
                          href={review.sourceUrl ?? settings.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-sweep text-xs font-bold text-clay"
                        >
                          Read on {reviewSourceLabel(review.source)}
                        </a>
                      </div>
                    </article>
                  );
                })}
                {BAKED_REVIEW_EXCERPTS.map((excerpt, i) => (
                  <article
                    key={`excerpt-${i}`}
                    className="flex w-[19rem] shrink-0 flex-col rounded-2xl border border-dashed border-primary-foreground/20 p-5 sm:w-[20rem]"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground/70">
                      Excerpt · {reviewSourceLabel(excerpt.source)}
                    </p>
                    <p className="mb-3 mt-3 text-sm italic leading-relaxed text-primary-foreground/85">
                      &ldquo;…{excerpt.text}&hellip;&rdquo;
                    </p>
                    <div className="mt-auto pt-3 text-right">
                      <a
                        href={excerpt.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-sweep text-xs font-bold text-clay"
                      >
                        Continue reading on{" "}
                        {reviewSourceLabel(excerpt.source)}
                      </a>
                    </div>
                  </article>
                ))}
              </CardMarquee>
            </Reveal>
          </>
        )}

        <div className="site-container text-center">
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href={settings.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold h-[54px] text-[13px]"
              >
                <span className="btn-sweep" aria-hidden="true" />
                Read our reviews on Google
                <ArrowUpRight className="relative h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/reviews"
                className="btn btn-ghost-ivory h-[54px] text-[13px]"
              >
                <span className="btn-sweep" aria-hidden="true" />
                About our reviews page
              </Link>
            </div>
            <p className="mx-auto mt-8 max-w-md text-xs leading-relaxed text-primary-foreground/70">
              {hasReviews
                ? "Ratings and reviews are read from the clinic's public listings and shown exactly as patients posted them — never edited, selected or invented."
                : "Ratings above are read from the clinic's live public listings; review texts will appear here exactly as patients wrote them — never edited, never invented."}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ 9. Visit CTA band */}
      <section aria-labelledby="visit-heading" className="relative overflow-hidden bg-primary py-20 text-primary-foreground sm:py-28 lg:py-32">
        {/* ghost motto watermark */}
        <p
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 top-1/2 hidden -translate-y-1/2 select-none font-display text-[9rem] font-semibold italic leading-none tracking-tighter text-primary-foreground/[0.045] xl:block"
        >
          Moving
        </p>
        <div className="site-container relative">
          <Reveal>
            <p className="kicker flex items-center gap-3 text-clay">
              <span aria-hidden="true" className="inline-block h-px w-8 bg-clay/70" />
              Visit the centre
            </p>
            <h2
              id="visit-heading"
              className="display-fluid-1 mt-5 max-w-3xl font-semibold tracking-tight"
            >
              Come see where{" "}
              <em className="font-display font-medium italic text-clay">
                recovery lives
              </em>
              .
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-10 border-t border-primary-foreground/15 pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <Reveal delay={0.05}>
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-clay" aria-hidden="true" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-foreground/75">
                    Address
                  </p>
                  <address className="mt-1.5 text-sm font-medium not-italic leading-relaxed text-primary-foreground/90">
                    {settings.address.line1}
                    <br />
                    {settings.address.line2}
                    <br />
                    {settings.address.city}
                    {settings.address.state ? `, ${settings.address.state}` : ""}{" "}
                    {settings.address.postcode}
                  </address>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-clay" aria-hidden="true" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-foreground/75">
                    Hours
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-primary-foreground/90">
                    {hoursOneLine}
                    <br />
                    <span className="text-primary-foreground/80">
                      Sundays closed · holidays may differ
                    </span>
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-clay" aria-hidden="true" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-foreground/75">
                    Speak to us
                  </p>
                  <a
                    href={`tel:${settings.phonePrimary}`}
                    className="link-sweep mt-1.5 block text-sm font-semibold leading-relaxed text-primary-foreground"
                  >
                    {settings.phonePrimaryDisplay}
                    {settings.phoneAlternateDisplay && (
                      <span className="block font-normal text-primary-foreground/80">
                        {settings.phoneAlternateDisplay}
                      </span>
                    )}
                    <span className="mt-1 block text-xs font-normal text-primary-foreground/80">
                      Walk-ins welcome · English &amp; Telugu
                    </span>
                  </a>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="flex h-full flex-col justify-between gap-5 sm:col-span-2 lg:col-span-1">
                <div className="flex flex-col gap-2.5">
                  <a
                    href={settings.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-sweep inline-flex items-center gap-2 text-sm font-bold text-clay"
                  >
                    Get directions
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link
                    href="/hyderabad"
                    className="link-sweep inline-flex items-center gap-2 text-sm font-bold text-clay"
                  >
                    Hyderabad &amp; outreach consultations
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
                <Link href="/book" className="btn btn-gold h-[54px] w-full text-[13px]">
                  <span className="btn-sweep" aria-hidden="true" />
                  <CalendarCheck className="relative h-[18px] w-[18px]" aria-hidden="true" />
                  Book an Assessment
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.25}>
            <p className="mt-8 text-xs text-primary-foreground/70">
              Walk-ins are welcome during clinic hours — an initial consultation
              is ₹300, and treatment charges are explained after assessment.
              Online requests are confirmed by phone; Sundays are unavailable,
              so requests roll to the next working day.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
