# Content still needed from the clinic

This is the honest launch checklist: everything the website needs from
**Raphael Physiotherapy & Rehabilitation Centre** before it can go public
without compromising the project's content policy — *never publish
unverified facts, testimonials, statistics, or credentials*.

> **2026-11 content brief applied:** Q01–Q30 + the Section 09 content library
> have been implemented — outpatient-led identity, the full service /
technique / condition catalogue, the real treating team, Mon–Sat 9 AM–8 PM
> hours, ₹300 initial consultation, Hyderabad & outreach page, and the
> pain-and-healing education article. Items marked ✔ below were resolved by
> that brief; ☐ items remain outstanding.

Everything currently live that depends on these items is either a
clearly-labelled placeholder (illustrative photography, general service copy
pending approval) or an honest empty state.

**Legend:** ☐ needed · ✔ resolved by the content brief · status notes describe what exists today.

---

## 1. Real facility photography (replaces illustrative placeholders)

☐ **Photographs of the actual centre**, taken by or for the clinic (Q08 says
original photographs will be supplied):

- Reception / waiting area
- Treatment rooms (at least one with a plinth in normal use)
- Rehabilitation gym & equipment (parallel bars, treadmill, bikes, pulleys…)
- In-patient room(s) (bed, surroundings — reassuring, not clinical-cold)
- Exterior / signage on Jampet Road (helps patients recognise the entrance)
- Portraits of Dr. V. Bharat, Dr. D. Roja Vandana, Dr. G. Sunil Kumar
- Gait-training or hands-on treatment in progress — **only if the patients
  and staff in frame give written photo consent**

The eight photos currently on the site are **placeholders** (six sourced
stock-style images, two AI-generated — see `public/asset-attribution.md`).
Every one is alt-prefixed "Illustrative photo:" and none claims to depict
the actual clinic. They must be replaced with clinic-owned photographs, or
properly licensed stock, before public launch.

Deliverables: original high-resolution files (JPG/PNG, un-compressed if
possible). They will be optimised by `scripts/prepare-assets.ts`.

## 2. Therapist profiles (with each physiotherapist's approval)

✔ **Resolved by the brief (Q08–Q10 + doctors board):** the three profiles are
seeded published — Dr. V. Bharat (Founder & Chief Physiotherapist, MPT
(Sports), FOMT), Dr. D. Roja Vandana (Senior Physiotherapist, BPT, FNMT —
women's health & pelvic-floor), Dr. G. Sunil Kumar (Consultant
Physiotherapist, BPT, FOMT), each with qualifications, expertise badges and
English/Telugu languages, served from the database AND the baked snapshot.

☐ Still welcome, to enrich the profiles: portrait photographs (with each
person's consent), universities + graduation years, years of experience (only
if the clinic wants them shown), council registration numbers for
verification.

## 3. Patient recovery stories (with written consent)

☐ For each story to be published on /stories (the clinic's before-and-after
treatment result boards and recovery-story collection are the source
material — Q23):

- The patient's own account (or an interview we may write up and have them
  approve)
- Written, signed consent to publish — the admin UI records a
  **consentStatus** and a reference for where the signed consent is filed
- Optional before/after photographs — separate photo consent required
- The physiotherapist involved, for attribution

Status: /stories currently points visitors to Google reviews instead — no
story publishes without documented consent.

## 4. Google Business Profile access (for the reviews integration)

**Partially resolved (2026-11-21, with the clinic owner's approval):** the
site now shows the clinic's real public ratings and reviews collected from
its public listings — Google Maps 4.8 (direct place link
`maps.google.com/?cid=6763952568799061372`), Justdial 4.7 with 78 customer
ratings, Lybrate 4.3, plus verbatim reviews/excerpts from those listings,
each attributed and linked (see `BAKED_REVIEWS` in `src/lib/baked-content.ts`
for the provenance contract). None of it is edited or invented; the full
history stays on each platform.

Still outstanding for the automatic path: the Google Places API keys
(`GOOGLE_PLACES_API_KEY` + `GOOGLE_PLACE_ID`) so new Google reviews sync
themselves (the sync joins the same cache the collected reviews live in).
Also, from whoever manages the clinic's Google listing:

- Confirmation of which Google account owns the Business Profile
- Confirmation that the listing's address/phone/hours match the site
  (they are the site's source of verified public facts)

Status: the reviews page serves the collected reviews today; the sync
plumbing stays ready — with no credentials it fails honestly and only the
collected reviews serve. Setup is documented in `docs/deployment.md`.

## 5. SMS provider credentials (appointment notifications)

☐ If the clinic wants SMS confirmations/reminders:

- Provider choice (the adapter ships for MSG91; others can be added)
- Provider API key / auth settings
- **DLT registration details** (India): entity ID, approved header/sender ID,
  and approved message template IDs for each notification type
- Confirmation of per-message costs and monthly volume expectations
- Clinic sign-off on reminder timing (default: 24 hours before the visit)

Status: without credentials, appointment requests still work — the site
simply never claims a message was sent (each SMS job records
`skipped_unconfigured`). Setup will be documented in
`docs/booking-and-sms.md`.

## 6. Social profile links

**Resolved (2026-11-21):** the clinic's public profiles were each opened and
matched to the clinic's own name/address/phone before being listed —
Facebook (facebook.com/RaphaelPhysiotherapyClinic, 2 reviews) and Instagram
(instagram.com/raphaelphysiotherapyclinic) are now verified public listings
in `SITE.publicListings`, linked from the reviews surfaces. The Justdial and
Lybrate listings are likewise verified and linked. Profiles the clinic does
not maintain are still not displayed.

## 7. Final domain & DNS

☐ The production domain (and who controls DNS). This sets
`NEXT_PUBLIC_SITE_URL`, which drives canonical URLs, the sitemap,
robots.txt, and structured data. It also requires an HTTPS certificate —
mandatory for the installable PWA (service workers only register on HTTPS;
see `docs/deployment.md`).

## 8. Legal review

☐ An advocate's review of the site's **Privacy Policy** and **Terms of
Use** (drafted in plain English at /privacy and /terms). They are honest
about what data the forms collect, but they are **not legal documents**
until reviewed. Confirm:

- Data retention periods (the drafts state practices, the clinic must
  confirm them)
- Whether appointment-request data counts as health information requiring
  special handling, and the clinic's chosen safeguards
- Any registration/statutory numbers that should (or must not) appear

## 9. Confirmation of operational facts

✔ **Resolved by the brief:** operating hours (Mon–Sat 9:00 AM–8:00 PM, Sunday
closed — seeded + baked), initial consultation fee (₹300, treatment charges
explained after assessment), primary/alternate phone numbers, WhatsApp
number, email, address lines (Ground & 1st Floors), lift & wheelchair access,
languages (English & Telugu), walk-ins without referral, the published
service catalogue (11 services built from the Section 09 library), and the
Hyderabad / Palakollu / Seethanagaram outreach schedules with venues.

☐ Items still needing clinic confirmation before they are treated as final:

- The **eleven published service descriptions** (professional copy built from
  the brief's own wording — read and approve each, or correct them)
- Booking window settings (how many days ahead, earliest bookable date)
- Booking mode: internal request form vs. an external booking link
- Approximate first-visit and follow-up session durations (Q16 was left blank)
- Any **impact statistics** the clinic wants shown — each requires a note on
  how the number was verified; otherwise they stay off the site

## 10. Staffing the website

☐ Decisions the clinic needs to make:

- Who will staff the `/admin` interface (names + emails for admin accounts;
  each gets an individual login, never a shared one)
- Who monitors the public email inbox (raphaelphysiotherapyclinic@gmail.com)
  and how quickly enquiries should be answered
- Who is authorised to publish patient stories and verify consent
- A higher-resolution master of the logo, if one exists (the supplied
  artwork is 225×225; a larger or vector master would sharpen app icons)

---

### Summary table

| # | Item | Blocks | Risk if launched without |
|---|------|--------|--------------------------|
| 1 | Real facility photos | Final imagery | Placeholder photos misrepresent nothing (labelled) but undersell the centre |
| 2 | Therapist profiles | /team content | Team page stays an honest empty state |
| 3 | Patient stories + consent | /stories content | Stories page points to Google reviews instead |
| 4 | Google Business Profile access | Live reviews | Collected public ratings/reviews live; API sync dormant until keys arrive |
| 5 | SMS credentials | SMS notifications | Requests work; no SMS is claimed as sent |
| 6 | Social links | Reviews surfaces | Facebook, Instagram, Justdial & Lybrate verified and linked |
| 7 | Final domain + DNS | Production deploy | Site cannot leave the staging URL |
| 8 | Legal review | Privacy/Terms final | Policies remain self-declared drafts |
| 9 | Hours/service confirmations | Final public facts | Configurable drafts keep serving |
| 10 | Admin staffing | Operations | First admin exists, but no operating procedure |

**Minimum honest launch set:** items 1, 7, 8, 9 (plus 10 for operations).
Items 2–6 gate features, not the launch itself — every one of them degrades
gracefully today.
