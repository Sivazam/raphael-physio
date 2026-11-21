import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  CalendarCheck,
  CalendarDays,
  Clock,
  MapPin,
  Phone,
} from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { CtaBand } from "@/components/site/cta-band";
import { getSettings } from "@/lib/settings";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hyderabad Consultations & Outreach Locations",
  description:
    "Raphael Physiotherapy & Rehabilitation Centre holds consultations in Hyderabad every second weekend of the month, and at Palakollu (West Godavari) every second and fourth Tuesday — plus a branch at Seethanagaram. Schedules, venues and booking details.",
  alternates: { canonical: "/hyderabad" },
  openGraph: {
    title: "Hyderabad Consultations & Outreach Locations",
    description:
      "Hyderabad consultation venues and schedules, West Godavari consultations and the Seethanagaram branch of Raphael Physiotherapy & Rehabilitation Centre.",
  },
};

export default async function HyderabadPage() {
  const settings = await getSettings();

  return (
    <>
      <PageHeader
        kicker="Consultations away from the centre"
        title="Hyderabad consultations & outreach locations"
        lede={`The centre's physiotherapists also consult outside Rajamahendravaram — in Hyderabad ${SITE.outreach.hyderabadSchedule}, and at Palakollu in West Godavari. Here are the current venues and how to book.`}
      />

      {/* ------------------------------------------------ Hyderabad venues */}
      <section aria-labelledby="hyd-heading" className="py-20 sm:py-28">
        <div className="site-container">
          <Reveal>
            <SectionHeading
              id="hyd-heading"
              kicker="Hyderabad"
              title="Two Hyderabad venues"
              lede={`Physiotherapy consultations are held in Hyderabad ${SITE.outreach.hyderabadSchedule} — call ahead to reserve a slot and confirm the venue for your date.`}
            />
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {SITE.outreach.hyderabadVenues.map((venue, i) => (
              <Reveal key={venue.name} delay={i * 0.1} variant="blur">
                <article className="flex h-full flex-col rounded-3xl border border-border/70 bg-card p-6 sm:p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-clay/35 bg-gold-soft/60 text-clay-deep">
                    <Building2 className="h-5.5 w-5.5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight">
                    {venue.name}
                  </h3>
                  <p className="mt-2 flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-clay-deep"
                      aria-hidden="true"
                    />
                    {venue.address}
                  </p>
                  <p className="mt-4 flex items-start gap-2.5 text-sm font-medium text-foreground/85">
                    <CalendarDays
                      className="mt-0.5 h-4 w-4 shrink-0 text-clay-deep"
                      aria-hidden="true"
                    />
                    Every second weekend of the month
                  </p>
                  <div className="mt-auto pt-6">
                    <a
                      href={`tel:${settings.phonePrimary}`}
                      className="btn btn-outline h-11 w-full text-[12px]"
                    >
                      <span className="btn-sweep" aria-hidden="true" />
                      <Phone className="relative h-4 w-4" aria-hidden="true" />
                      Call to book — {settings.phonePrimaryDisplay}
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <p className="mt-6 rounded-2xl border border-border/70 bg-paper px-4 py-3.5 text-sm leading-relaxed text-muted-foreground">
              Venue schedules can shift around public holidays — always call
              before travelling, and mention the consultation date you plan
              for. Hyderabad patients are also welcome at the main centre in
              Rajamahendravaram, Monday–Saturday.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ Other outreach */}
      <section aria-labelledby="outreach-heading" className="bg-paper py-20 sm:py-28">
        <div className="site-container">
          <Reveal>
            <SectionHeading
              id="outreach-heading"
              kicker="Other locations"
              title="Closer to home in West Godavari & Seethanagaram"
              lede="Consultations and rehabilitation services nearer the East & West Godavari communities the centre serves."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {/* Palakollu — West Godavari consultations */}
            <Reveal variant="blur">
              <article className="flex h-full flex-col rounded-3xl border border-border/70 bg-card p-6 sm:p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-clay/35 bg-gold-soft/60 text-clay-deep">
                  <Clock className="h-5.5 w-5.5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight">
                  West Godavari consultations — Palakollu
                </h3>
                <p className="mt-2 flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-clay-deep"
                    aria-hidden="true"
                  />
                  {SITE.outreach.palakolluVenue}
                </p>
                <p className="mt-4 flex items-start gap-2.5 text-sm font-medium text-foreground/85">
                  <CalendarDays
                    className="mt-0.5 h-4 w-4 shrink-0 text-clay-deep"
                    aria-hidden="true"
                  />
                  Every second and fourth Tuesday
                </p>
                <div className="mt-auto pt-6">
                  <a
                    href={`tel:${settings.phonePrimary}`}
                    className="btn btn-outline h-11 w-full text-[12px]"
                  >
                    <span className="btn-sweep" aria-hidden="true" />
                    <Phone className="relative h-4 w-4" aria-hidden="true" />
                    Call to book
                  </a>
                </div>
              </article>
            </Reveal>

            {/* Seethanagaram branch */}
            <Reveal delay={0.1} variant="blur">
              <article className="flex h-full flex-col rounded-3xl border border-border/70 bg-card p-6 sm:p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-clay/35 bg-gold-soft/60 text-clay-deep">
                  <MapPin className="h-5.5 w-5.5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight">
                  Seethanagaram branch
                </h3>
                <p className="mt-2 flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-clay-deep"
                    aria-hidden="true"
                  />
                  {SITE.outreach.seethanagaramBranch}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Rehabilitation services run at this branch in coordination
                  with the main centre — call to confirm current services and
                  appointment hours before visiting.
                </p>
                <div className="mt-auto pt-6">
                  <a
                    href={`tel:${settings.phonePrimary}`}
                    className="btn btn-outline h-11 w-full text-[12px]"
                  >
                    <span className="btn-sweep" aria-hidden="true" />
                    <Phone className="relative h-4 w-4" aria-hidden="true" />
                    Call to book
                  </a>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        title="Can't reach a consultation location? The centre is open six days a week."
        body={`Outreach dates fill quickly — the surest way to be seen is the main centre on Jampet Road, Rajamahendravaram (Monday–Saturday, 9:00 AM–8:00 PM, walk-ins welcome). Or call ${settings.phonePrimaryDisplay} to plan around the next Hyderabad weekend.`}
        extraLink={{ label: "Contact & directions", href: "/contact" }}
        note="Hyderabad and Palakollu consultations are booked by phone — no online slot booking for outreach dates yet."
      />
    </>
  );
}
