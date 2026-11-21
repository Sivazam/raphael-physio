import type { Metadata } from "next";
import Link from "next/link";
import {
  Brain,
  CalendarCheck,
  HandHeart,
  HelpCircle,
  HeartHandshake,
  Phone,
  Sparkles,
} from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { CtaBand } from "@/components/site/cta-band";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Understanding Pain & Healing: The Role of Your Body and Mind",
  description:
    "A patient-education article from Raphael Physiotherapy & Rehabilitation Centre — pain is not just physical, your body plays an active role in healing, and your mindset can support your recovery.",
  alternates: { canonical: "/patient-education" },
  openGraph: {
    title: "Understanding Pain & Healing: The Role of Your Body and Mind",
    description:
      "Why pain is more than physical, how the body heals itself, and how mindset supports recovery — patient education from Raphael Physiotherapy & Rehabilitation Centre.",
  },
};

/** The clinic's own education questions, printed on its boards. */
const ASK_US_HOW = [
  "How jaw & pelvis are reflective to each other…?",
  "How can a casual neck pain or a simple teeth cleaning affect different areas of the body…?",
  "Does a scar — from a simple nail scratch to a major surgical cut — contribute to a pain anywhere in your body…?",
  "Does your jaw control your whole body from head to toe…?",
  "Can your period days be as normal & happier as any other day…?",
  "Is dehydration, which leads to many health problems, always about lack of water consumption…?",
  "Is the bond between the muscular structure and fertility that strong…?",
  "Does the pelvic floor take part in all your movements from head to toe, and in global well-being…?",
  "Do you really think sleeplessness (insomnia) is just because of ageing, physical exertion or mental stress…?",
  "Do you know that you can wear normal sandals even in your 3rd trimester of pregnancy…?",
  "Do you know that magnesium plays a crucial role in all your health…?",
];

export default async function PatientEducationPage() {
  const settings = await getSettings();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "Understanding Pain & Healing: The Role of Your Body and Mind",
    about: "Pain science and recovery for physiotherapy patients",
    publisher: { "@type": "Organization", name: settings.address.city },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHeader
        kicker="Patient education"
        title="Understanding Pain & Healing: The Role of Your Body and Mind"
        lede="Pain is not just physical. Recovery is more than just treatment. A short article from the clinic about how your body and mind take part in healing."
      />

      {/* --------------------------------------------------------- Article */}
      <section aria-labelledby="article-heading" className="py-20 sm:py-28">
        <div className="site-container grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <Reveal>
              <SectionHeading
                id="article-heading"
                kicker="From the clinic"
                title="Pain is a complex experience"
                lede="While pain may begin with an injury or physical condition, our emotions, thoughts, stress levels, sleep and past experiences can influence how we experience it. That's why two people with similar injuries may experience pain differently."
              />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="prose-editorial mt-8 max-w-none">
                <h3 className="flex items-center gap-3 text-xl font-semibold tracking-tight">
                  <Brain
                    className="h-5 w-5 shrink-0 text-clay-deep"
                    aria-hidden="true"
                  />
                  Your body plays an active role in healing.
                </h3>
                <p>
                  The human body has remarkable natural healing and adaptation
                  mechanisms. Medical treatment and physiotherapy work alongside
                  these processes — addressing problems, creating favourable
                  conditions for recovery, restoring movement and helping the
                  body regain strength and function.
                </p>

                <h3 className="mt-10 flex items-center gap-3 text-xl font-semibold tracking-tight">
                  <HeartHandshake
                    className="h-5 w-5 shrink-0 text-clay-deep"
                    aria-hidden="true"
                  />
                  Your mindset can support your recovery.
                </h3>
                <p>
                  Understanding your condition, trusting the recovery process
                  and maintaining a hopeful attitude can help you stay
                  motivated and actively participate in rehabilitation.
                  Confidence, patience and consistency often make the journey
                  easier.
                </p>

                <p>
                  Recovery isn&apos;t always straightforward. Some conditions
                  take longer to improve, and experiencing fear, frustration
                  or setbacks along the way is completely normal. What matters
                  is recognising that appropriate treatment, belief in your
                  body&apos;s ability to heal and a positive approach to
                  recovery can work together to support the healing process.
                </p>

                <blockquote className="border-l-2 border-clay/60 pl-5 font-display text-lg italic leading-relaxed text-foreground/85 sm:text-xl">
                  Healing is a journey in which your body, mind and treatment
                  work together. Give yourself time, stay engaged in your
                  recovery and remember that progress can happen one step at a
                  time.
                </blockquote>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  Every small step forward is progress — and having confidence
                  in that journey can make a meaningful difference.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Aside — where to learn more */}
          <div className="space-y-6 lg:sticky lg:top-32 lg:self-start">
            <Reveal delay={0.12} variant="blur">
              <div className="rounded-3xl border border-border/70 bg-card p-6 sm:p-8">
                <h3 className="flex items-center gap-3 text-lg font-semibold tracking-tight">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-clay/15 text-clay-deep">
                    <HandHeart
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                  </span>
                  Where this fits into your care
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  This article is general education from the clinic — it
                  explains the &ldquo;why&rdquo; behind what your
                  physiotherapist works on with you. Your own programme is
                  always designed from your assessment, never from a page.
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    href="/exercises"
                    className="link-sweep text-sm font-bold text-clay-deep"
                  >
                    Browse the exercise library
                  </Link>
                  <Link
                    href="/services"
                    className="link-sweep text-sm font-bold text-clay-deep"
                  >
                    Explore our services
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18} variant="blur">
              <div className="rounded-3xl bg-ink p-6 text-primary-foreground sm:p-8">
                <h3 className="flex items-center gap-3 text-lg font-semibold tracking-tight">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-clay/15 text-clay">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </span>
                  Talk to us about it
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/80">
                  Questions about your pain, your recovery, or how your
                  treatment plan is built? Bring them to a first visit — walk
                  in during clinic hours, or call the centre.
                </p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={`tel:${settings.phonePrimary}`}
                    className="btn btn-gold h-11 text-[12px]"
                  >
                    <span className="btn-sweep" aria-hidden="true" />
                    <Phone className="relative h-4 w-4" aria-hidden="true" />
                    {settings.phonePrimaryDisplay}
                  </a>
                  <Link
                    href="/book"
                    className="btn btn-ghost-ivory h-11 text-[12px]"
                  >
                    <span className="btn-sweep" aria-hidden="true" />
                    <CalendarCheck className="relative h-4 w-4" aria-hidden="true" />
                    Book an Assessment
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Ask us how band */}
      <section
        aria-labelledby="ask-us-heading"
        className="bg-paper py-20 sm:py-28"
      >
        <div className="site-container">
          <Reveal>
            <SectionHeading
              id="ask-us-heading"
              kicker="Ask us how"
              title="Questions from our clinic boards"
              lede="The curiosity our boards invite every day — bring any of these to a consultation and the physiotherapist will walk you through the answers."
            />
          </Reveal>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {ASK_US_HOW.map((question, i) => (
              <li key={question}>
                <Reveal delay={i * 0.04}>
                  <p className="flex h-full items-start gap-3 rounded-2xl border border-border/70 bg-card px-4 py-3.5 text-sm leading-relaxed text-foreground/85">
                    <HelpCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-clay-deep"
                      aria-hidden="true"
                    />
                    {question}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal delay={0.15}>
            <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
              These are education prompts from the clinic&apos;s own boards —
              answered individually at assessment, never generically online.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Recovery is a journey — start it with a proper assessment."
        body="Pain is complex, but the first step is simple: walk in during clinic hours, or book an assessment. No referral needed — we'll listen, assess and explain what your recovery could look like."
        extraLink={{ label: "Our services", href: "/services" }}
        note="An initial consultation is ₹300 — treatment charges are explained after assessment."
      />
    </>
  );
}
