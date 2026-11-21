/**
 * Canonical, verified public facts about the clinic.
 *
 * This module is the single hard-coded source for information that is
 * publicly verifiable. Editable/operational values (social links, booking
 * mode, operating hours) live in the database (ClinicSetting /
 * OperatingHour) and are read through `@/lib/settings`. Seed data in
 * `prisma/seed.ts` derives from these constants so there are never two
 * conflicting hard-coded versions of the same fact.
 *
 * Anything not verified (statistics) is intentionally absent here — see
 * docs/content-needed.md. Social profiles are listed under publicListings
 * only after each was opened and matched to the clinic's own details.
 */

export const SITE = {
  name: "Raphael Physiotherapy & Rehabilitation Centre",
  extendedName:
    "Raphael Physiotherapy & Rehabilitation Centre (In-Patient & Day Care Centre)",
  shortName: "Raphael Physio",
  /** The clinic's own positioning line — "An Integrated & Advanced Physiotherapy Centre". */
  positioning: "An Integrated & Advanced Physiotherapy Centre",
  /** The clinic's own motto, exactly as written inside their logo artwork. */
  motto: "Mission To Make Man Moving",
  /** Supplemental brand phrases, as printed on the clinic's boards. */
  trustPhrase: "In God We Trust",
  healingPhrase: "We will treat, God will heal.",
  tagline:
    "An integrated & advanced physiotherapy centre in Rajamahendravaram",
  description:
    "Integrated & advanced physiotherapy centre on Jampet Road, Rajamahendravaram — assessment-led, personalised outpatient care for pain and injury (walk-ins welcome, no referral needed), advanced manual therapy and dry needling, neurological, women's & pelvic-health rehabilitation, and dedicated in-patient & day care programmes.",

  // Verified public contact details (from public business listings — see docs/content-needed.md)
  phonePrimary: "+919959274929",
  phonePrimaryDisplay: "+91 99592 74929",
  phoneAlternate: "+919985868008",
  phoneAlternateDisplay: "+91 99858 68008",
  /** Landline from the clinic's boards — shown on the contact page. */
  phoneLandline: "08832470757",
  phoneLandlineDisplay: "0883 247 0757",
  email: "raphaelphysiotherapyclinic@gmail.com",
  /** WhatsApp number (same as the primary phone) for quick enquiries. */
  whatsappUrl: "https://wa.me/919959274929",

  address: {
    line1: "26-3-23/3, Ground & 1st Floors",
    line2: "Beside Sunstar Hospital and Venki's Delight, Jampet Road",
    line3: "Opposite Hotel Anand Regency, Kambala Peta",
    city: "Rajamahendravaram",
    state: "Andhra Pradesh",
    postcode: "533103",
    country: "India",
  },

  /**
   * Link to the clinic's Google Maps listing — the canonical place URL,
   * verified against the live listing ("Raphael Physiotherapy &
   * Rehabilitation Centre (IN-PATIENT & DAY CARE CENTRE)", 4.8 stars,
   * matching address & phone) on the date in PUBLIC_LISTINGS_VERIFIED_ON.
   */
  mapsUrl: "https://maps.google.com/?cid=6763952568799061372",

  /**
   * The clinic's other verified public listings — the places patients
   * actually review the clinic. Each was opened and checked against the
   * clinic's own name/address/phone before being listed here. Ratings shown
   * on the website are read from these listings and always linked, never
   * paraphrased or aggregated into an invented figure.
   */
  publicListings: {
    google: {
      platform: "Google Maps",
      rating: 4.8,
      /** Google did not display a public review count to signed-out visitors. */
      ratingsCount: null,
      url: "https://maps.google.com/?cid=6763952568799061372",
      note: "The clinic's Google Maps listing",
    },
    justdial: {
      platform: "Justdial",
      rating: 4.7,
      /** "Rated 4.7 based on 78 Customer Reviews and Ratings" — the listing's own public figure. */
      ratingsCount: 78,
      url: "https://www.justdial.com/Rajahmundry/Raphael-Physiotherapy-Clinic-Opposite-Anandh-Regency-Beside-Sunstar-Hospital-Jam-Peta/9999PX883-X883-151231131539-I4S8_BZDET",
      note: "Raphael Physiotherapy Clinic, Jam Peta, Rajahmundry",
    },
    lybrate: {
      platform: "Lybrate",
      rating: 4.3,
      ratingsCount: null,
      url: "https://www.lybrate.com/rajahmundry/clinic/raphael-physiotherapy-pain-relief-clinic-ganuga-veedhi-97ae",
      note: "Raphael Physiotherapy — Dr. Bharath Vutala, ₹300 consultation",
    },
    facebook: {
      platform: "Facebook",
      rating: null,
      ratingsCount: 2,
      url: "https://www.facebook.com/RaphaelPhysiotherapyClinic",
      note: "The clinic's Facebook page",
    },
    instagram: {
      platform: "Instagram",
      rating: null,
      ratingsCount: null,
      url: "https://www.instagram.com/raphaelphysiotherapyclinic",
      note: "The clinic's Instagram profile",
    },
  },

  /** Initial consultation fee, as confirmed by the clinic. */
  initialConsultationFee: "₹300",

  /** Outreach consultations held away from the Rajamahendravaram centre. */
  outreach: {
    hyderabadSchedule: "every second weekend of the month",
    hyderabadVenues: [
      {
        name: "KK's Doctors Plaza",
        address:
          "Kalyan Nagar Phase-1, Vengal Rao Nagar Road, Madhuranagar, Hyderabad",
      },
      {
        name: "Hotel One Continent (4th Floor)",
        address: "Abids, Hyderabad",
      },
    ],
    palakolluSchedule: "every second and fourth Tuesday",
    palakolluVenue:
      "Hormones Hospital, behind TTD Road, Housing Board Colony, Palakollu (West Godavari)",
    seethanagaramBranch:
      "C/o Rama Nursing Home (Sasikala Hospital), Raghudevapuram, Seethanagaram",
  },

  // Clinic-local timezone. All booking date handling must use this.
  timezone: "Asia/Kolkata",

  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://raphaelphysio.example.local", // replace at deployment — see docs/deployment.md
} as const;

/**
 * When the public listing data above (ratings, counts, URLs) was verified by
 * opening each live listing. Bump this whenever the numbers are re-checked.
 */
export const PUBLIC_LISTINGS_VERIFIED_ON = "21 November 2026";

export const SITE_ADDRESS_ONE_LINE = [
  SITE.address.line1,
  SITE.address.line2,
  SITE.address.line3,
  [SITE.address.city, SITE.address.state, SITE.address.postcode].join(" "),
].join(", ");

export function formatPhoneHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
