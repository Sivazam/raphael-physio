import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  ChevronRight,
  ExternalLink,
  MapPin,
  Phone,
  Quote,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { CtaBand } from "@/components/site/cta-band";
import { CardMarquee } from "@/components/site/card-marquee";
import { getReviewSnapshot } from "@/lib/google-reviews";
import { getSettings } from "@/lib/settings";
import { PUBLIC_LISTINGS_VERIFIED_ON, SITE } from "@/lib/site";
import { BAKED_REVIEW_EXCERPTS } from "@/lib/baked-content";
import {
  GoogleAttribution,
  ReviewCard,
  ReviewExcerptCard,
  StarRating,
} from "./_components/review-parts";

/**
 * /reviews — the patient-reviews page.
 *
 * HONESTY CONTRACT (do not weaken):
 * - Every rating, count, review text, author name and date rendered here
 *   comes from the clinic's real public listings: either the review cache
 *   (rows synced from the authorized Google integration or collected
 *   verbatim from public listings — src/lib/baked-content.ts holds the
 *   provenance contract) or the verified listing figures in SITE.
 * - Listing ratings are always shown attributed and linked to the exact
 *   public listing they were read from — never merged into an invented
 *   single "overall" figure, never shown without their platform.
 * - Excerpts of reviews whose full text was never publicly visible are
 *   shown ONLY as clearly-labelled excerpts, never rated, never presented
 *   as complete reviews.
 * - JSON-LD Review markup is emitted ONLY for complete real reviews, and an
 *   aggregateRating is NEVER emitted: the collected window is a subset of
 *   each platform's total reviews, so an aggregate computed from it would
 *   misrepresent the listings (see master plan §7/SEO guidance).
 */

export const metadata: Metadata = {
  title: "Patient Reviews",
  description:
    "Real patient reviews and ratings for Raphael Physiotherapy & Rehabilitation Centre — read from the clinic's public listings on Google Maps, Justdial and Lybrate, shown exactly as patients posted them.",
  alternates: { canonical: "/reviews" },
  openGraph: {
    title: "Patient Reviews",
    description:
      "Ratings and reviews from the clinic's public listings — never edited, selected or invented.",
  },
};

/* ------------------------------------------------------------ formatting */

const DAY_FMT = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: SITE.timezone,
});
const SYNC_FMT = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: SITE.timezone,
});

function formatDay(iso: string): string {
  try {
    return DAY_FMT.format(new Date(iso));
  } catch {
    return iso;
  }
}

function formatSyncTime(iso: string): string {
  try {
    return SYNC_FMT.format(new Date(iso));
  } catch {
    return iso;
  }
}

/** Plural helper that accepts the literal-typed listing counts. */
function pluralReviews(count: number): string {
  return count === 1 ? "review" : "reviews";
}

/* ------------------------------------------------------------- content */

/** The verified public listings shown on this page — figures from SITE. */
const RATING_LISTINGS = [
  SITE.publicListings.google,
  SITE.publicListings.justdial,
  SITE.publicListings.lybrate,
] as const;

const OTHER_LISTINGS = [
  SITE.publicListings.facebook,
  SITE.publicListings.instagram,
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    icon: MapPin,
    title: "Reviews live where patients post them",
    text: "Patients review this centre on public listings — Google Maps, Justdial, Lybrate and Facebook. Each rating above was read from the live listing and links straight to it, exactly as each platform displays it.",
  },
  {
    icon: Quote,
    title: "Collected verbatim",
    text: "Reviews shown below are copied exactly as they appear on those public listings — the same words, the same stars — each attributed and linked back to where it was posted. Nothing is edited or rewritten.",
  },
  {
    icon: BadgeCheck,
    title: "The complete history stays public",
    text: "This page carries what it has collected; every full review history stays on the platform it was posted on. And once the clinic connects its Google profile through Google's official API, new Google reviews will arrive here on their own.",
  },
] as const;

function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="py-20 sm:py-28">
      <div className="site-container">
        <Reveal>
          <SectionHeading
            id="how-heading"
            kicker="How this page works"
            title="Real reviews, zero manual edits"
            lede="Where the reviews come from, how they reach this page, and where the complete histories live — plainly."
          />
        </Reveal>
        <ol className="mt-12 grid gap-8 lg:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.06} as="li">
              <div className="flex h-full flex-col border-t-2 border-clay/60 pt-5">
                <span className="flex items-center gap-3">
                  <span className="font-display text-3xl font-semibold text-clay-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ink text-clay">
                    <step.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.text}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ page */

export default async function ReviewsPage() {
  const [snapshot, settings] = await Promise.all([
    getReviewSnapshot(),
    getSettings(),
  ]);
  const reviewsUrl = settings.googleReviewsUrl ?? settings.mapsUrl;
  const hasReviews = snapshot.reviews.length > 0;

  const lede = hasReviews
    ? "Ratings and review texts read directly from the clinic's public listings — on Google, Justdial and Lybrate — shown exactly as patients posted them."
    : "This page carries our patients' public reviews — unedited, unfiltered, always sourced. Until a review is collected, it carries nothing at all.";

  return (
    <>
      {/* ------------------------------------------- espresso hero band */}
      <section className="relative overflow-hidden bg-ink text-primary-foreground">
        {/* gold glow + ghost quote glyph, like the homepage reviews band */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-40 h-[26rem] w-[26rem] rounded-full opacity-[0.14]"
          style={{
            background:
              "radial-gradient(closest-side, oklch(0.82 0.11 90), transparent)",
          }}
        />
        <p
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 right-4 select-none font-display text-[11rem] font-semibold italic leading-none tracking-tighter text-clay/[0.07] sm:text-[13rem]"
        >
          &rdquo;
        </p>
        <div className="site-container relative pb-16 pt-12 text-center sm:pb-24 sm:pt-16">
          <Reveal>
            <nav aria-label="Breadcrumb" className="mb-10">
              <ol className="flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground/60">
                <li>
                  <Link
                    href="/"
                    className="link-sweep hover:text-primary-foreground"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-primary-foreground/40" />
                </li>
                <li aria-current="page" className="text-clay">
                  Reviews
                </li>
              </ol>
            </nav>

            <p
              aria-hidden="true"
              className="font-display text-[7rem] leading-[0.4] text-clay/40 sm:text-[9rem]"
            >
              &ldquo;
            </p>
            <p className="kicker mt-6 justify-center text-center text-clay">
              Patient feedback
            </p>
            <h1 className="display-fluid-1 mx-auto mt-5 max-w-3xl font-semibold tracking-tight">
              What patients say —{" "}
              <em className="font-display font-medium italic text-clay">
                in public, where they posted it
              </em>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/75 sm:text-lg">
              {lede}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              {reviewsUrl && (
                <a
                  href={reviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold h-[54px] text-[13px]"
                >
                  <span className="btn-sweep" aria-hidden="true" />
                  Read our reviews on Google
                  <ExternalLink className="relative h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <a
                href={`tel:${settings.phonePrimary}`}
                className="btn btn-ghost-ivory h-[54px] text-[13px]"
              >
                <span className="btn-sweep" aria-hidden="true" />
                <Phone className="relative h-[18px] w-[18px]" aria-hidden="true" />
                {settings.phonePrimaryDisplay}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------- ratings from verified public listings */}
      <section
        aria-labelledby="listings-heading"
        className="bg-paper py-20 sm:py-28"
      >
        <div className="site-container">
          <Reveal>
            <SectionHeading
              id="listings-heading"
              kicker="Verified public listings"
              title="The ratings patients have already given"
              lede={`Read directly from the clinic's public listings — never typed in by hand, never merged into one invented figure. Each one links to the exact listing it was read from (checked ${PUBLIC_LISTINGS_VERIFIED_ON}).`}
            />
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {RATING_LISTINGS.map((listing, i) => (
              <Reveal key={listing.platform} delay={i * 0.06} as="div">
                <div className="flex h-full flex-col rounded-3xl border border-border/70 bg-card p-6 transition-colors duration-300 hover:border-clay/60 sm:p-7">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-lg font-semibold tracking-tight">
                      {listing.platform}
                    </h3>
                    {listing.rating !== null && (
                      <span className="font-display text-4xl font-semibold tracking-tight text-clay-deep">
                        {listing.rating.toFixed(1)}
                      </span>
                    )}
                  </div>
                  {listing.rating !== null && (
                    <div className="mt-3">
                      <StarRating
                        value={listing.rating}
                        labelPrefix={`Rating on ${listing.platform}`}
                      />
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        {listing.ratingsCount
                          ? `Out of 5, as displayed by ${listing.platform} · ${listing.ratingsCount} customer ratings on the listing.`
                          : `Out of 5, as displayed by ${listing.platform} when we checked.`}
                      </p>
                    </div>
                  )}
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    {listing.note}
                  </p>
                  <div className="mt-auto pt-6">
                    <a
                      href={listing.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-sweep text-xs font-bold text-clay-deep"
                    >
                      Open the {listing.platform} listing
                      <ArrowUpRight
                        className="ml-1 inline h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <p className="mt-8 text-xs leading-relaxed text-muted-foreground">
              Patients also post about the centre on other platforms:{" "}
              {OTHER_LISTINGS.map((listing, i) => (
                <span key={listing.platform}>
                  {i > 0 && " · "}
                  <a
                    href={listing.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-sweep font-bold text-clay-deep"
                  >
                    {listing.platform}
                    {listing.ratingsCount
                      ? ` (${listing.ratingsCount} ${pluralReviews(listing.ratingsCount)})`
                      : ""}
                  </a>
                </span>
              ))}
              . Those profiles belong to the clinic and are linked, not merged.
            </p>
          </Reveal>
        </div>
      </section>

      {hasReviews ? (
        /* ----------------------------------- collected reviews (real data) */
        <section
          aria-labelledby="collected-reviews-heading"
          className="bg-paper pb-20 sm:pb-28"
        >
          <div className="site-container">
            <Reveal>
              <SectionHeading
                id="collected-reviews-heading"
                kicker="Collected reviews"
                title="Reviews, exactly as patients wrote them"
                lede="Copied verbatim from the public listings above — every rating, word and attribution exactly as posted, each linked back to its platform."
              />
            </Reveal>

            {/* auto-scrolling review rail — drifts the opposite way to the
                homepage exercise rail; hover pauses, hold & drag to browse */}
            <Reveal delay={0.12} className="mt-12">
              <CardMarquee
                ariaLabel="Patient reviews collected from public listings — auto-scrolling; hover to pause, drag to browse"
                direction="right"
                speed={22}
                groupClassName="gap-6 pr-6"
              >
                {snapshot.reviews.map((review) => (
                  <div
                    key={review.id}
                    className="flex w-[20rem] shrink-0 sm:w-[22rem]"
                  >
                    <ReviewCard
                      review={review}
                      listingUrl={reviewsUrl ?? "#"}
                      formatDate={formatDay}
                    />
                  </div>
                ))}
                {BAKED_REVIEW_EXCERPTS.map((excerpt, i) => (
                  <div
                    key={`excerpt-${i}`}
                    className="flex w-[20rem] shrink-0 sm:w-[22rem]"
                  >
                    <ReviewExcerptCard
                      text={excerpt.text}
                      source={excerpt.source}
                      sourceUrl={excerpt.sourceUrl}
                    />
                  </div>
                ))}
              </CardMarquee>
            </Reveal>

            <Reveal delay={0.16}>
              <GoogleAttribution
                listingUrl={reviewsUrl ?? "#"}
                googleTotalReviews={snapshot.googleTotalReviews}
                platformsNote={`The clinic is also reviewed on Justdial and Lybrate — their ratings are shown above, each linked to its own listing, and never merged together.`}
              />
            </Reveal>

            <Reveal delay={0.18}>
              <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs leading-relaxed text-muted-foreground">
                <span>Collected from the clinic&apos;s public listings on{" "}
                {PUBLIC_LISTINGS_VERIFIED_ON}.</span>
                {snapshot.configured && snapshot.lastSyncedAt && (
                  <span>
                    Last Google refresh: {formatSyncTime(snapshot.lastSyncedAt)}.
                  </span>
                )}
              </p>
            </Reveal>
          </div>
        </section>
      ) : (
        /* ----------------------------------- nothing collected (honest state) */
        <section
          aria-labelledby="reviews-not-connected-heading"
          className="bg-paper py-20 sm:py-28"
        >
          <div className="site-container grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <Reveal>
              <h2
                id="reviews-not-connected-heading"
                className="display-fluid-2 max-w-xl font-semibold tracking-tight text-foreground"
              >
                No review texts here yet —{" "}
                <em className="font-display font-medium italic text-clay-deep">
                  and none invented.
                </em>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Patients do review this centre on the public listings above —
                in their own words, under their own names, with the ratings
                shown on each platform. When a review is collected, it appears
                on this page exactly as it was posted.
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                Until then, you will not find a review text or a review count
                on this page that a public listing does not back. A number we
                cannot verify is not a number we will show.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="relative overflow-hidden rounded-3xl bg-ink p-6 text-primary-foreground sm:p-8">
                {/* gold glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-32 h-[22rem] w-[22rem] rounded-full opacity-20"
                  style={{
                    background:
                      "radial-gradient(closest-side, oklch(0.76 0.125 90), transparent)",
                  }}
                />
                <p className="relative text-xs font-bold uppercase tracking-[0.18em] text-clay">
                  Our review policy
                </p>
                <ul className="relative mt-6 space-y-5">
                  {[
                    {
                      icon: BadgeCheck,
                      title: "Numbers only from listings",
                      text: "Every rating and review count on this page is read from the clinic's public listings — and linked so you can check it yourself.",
                    },
                    {
                      icon: ShieldCheck,
                      title: "No invented reviews",
                      text: "No review, reviewer name or rating is ever written by us. Until real ones are collected, this page shows only what the listings show.",
                    },
                    {
                      icon: Quote,
                      title: "Shown as posted",
                      text: "Review text is displayed exactly as it appears on the platform it was posted on — not edited, selected or rewritten to flatter the clinic.",
                    },
                  ].map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <item.icon
                        className="mt-0.5 h-5 w-5 shrink-0 text-clay"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold tracking-tight">
                          {item.title}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-primary-foreground/80">
                          {item.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <HowItWorks />

      <CtaBand
        title="Come and form your own opinion."
        body="Reviews tell you how others experienced their care. The surest way to judge a rehabilitation centre is to visit it — meet the team, see the space, and talk through what recovery would look like for you."
        extraLink={
          reviewsUrl
            ? {
                label: "Read our reviews on Google",
                href: reviewsUrl,
                external: true,
              }
            : undefined
        }
        note="This sends an appointment request — our team confirms the slot by phone. Sunday bookings are unavailable."
      />

      {/*
        JSON-LD: a plain WebPage always; Review items ONLY for complete real
        collected/synced reviews (excerpts are deliberately excluded — they
        are partial quotes, not complete reviews). aggregateRating is
        deliberately NEVER emitted: the collected window is a subset of
        each platform's total reviews, so an aggregate computed from it
        would misrepresent the listings.
      */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            hasReviews
              ? {
                  "@context": "https://schema.org",
                  "@graph": [
                    {
                      "@type": "WebPage",
                      name: "Patient Reviews — Raphael Physiotherapy & Rehabilitation Centre",
                      url: `${SITE.url}/reviews`,
                    },
                    ...snapshot.reviews.map((review) => ({
                      "@type": "Review",
                      itemReviewed: {
                        "@type": "MedicalClinic",
                        name: SITE.name,
                        url: SITE.url,
                      },
                      author: {
                        "@type": "Person",
                        name:
                          review.author ??
                          (review.source === "justdial"
                            ? "A patient on Justdial"
                            : "A patient"),
                      },
                      ...(review.postedAt
                        ? { datePublished: review.postedAt.slice(0, 10) }
                        : {}),
                      ...(review.text ? { reviewBody: review.text } : {}),
                      reviewRating: {
                        "@type": "Rating",
                        ratingValue: review.rating,
                        bestRating: 5,
                        worstRating: 1,
                      },
                    })),
                  ],
                }
              : {
                  "@context": "https://schema.org",
                  "@type": "WebPage",
                  name: "Patient Reviews — Raphael Physiotherapy & Rehabilitation Centre",
                  url: `${SITE.url}/reviews`,
                }
          ),
        }}
      />
    </>
  );
}
