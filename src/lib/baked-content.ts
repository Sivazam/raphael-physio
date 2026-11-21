/**
 * Baked-in published content — the deployment safety net.
 *
 * WHY THIS EXISTS: the clinic database is a local SQLite file (`db/custom.db`,
 * git-ignored) plus a git-ignored `.env`. On serverless hosts (Vercel & co.)
 * neither travels with the deployment, so every database query fails and the
 * public pages — which are written to degrade silently — would render with
 * empty services/exercises sections and zeroed stat counters.
 *
 * This module is the single source of truth for the PUBLISHED seed content:
 *   - `prisma/seed.ts` inserts it into SQLite (local dev + admin CMS),
 *   - `src/lib/catalog.ts` serves it verbatim when the database is
 *     unavailable or empty (serverless deploys, wiped dev databases).
 *
 * Content policy is unchanged (docs/content-needed.md): only clinic-approved,
 * published copy lives here; drafts stay out. When the clinic edits content
 * through /admin those edits live in the database only — this snapshot stays
 * fixed until the next content release updates it (see BAKED_CONTENT_DATE).
 *
 * Current snapshot: clinic-supplied content brief (Q01–Q30 + Section 09
 * content library) — outpatient-led identity, full service/technique/condition
 * catalogue, verified team profiles, Mon–Sat 9 AM–8 PM hours.
 */

import type { FaqItem, Session } from "./content";

/** When this baked snapshot was last reviewed. Bump on content changes. */
export const BAKED_CONTENT_DATE = new Date("2026-11-21T00:00:00.000Z");

/* ------------------------------------------------------------------ types */

/** Mirrors the Prisma `category` include used by the public pages. */
export interface ServiceCategoryRef {
  name: string;
  slug: string;
}

/** Full exercise-category row (ExerciseCategory has no timestamp columns). */
export interface CatalogExerciseCategory {
  id: string;
  name: string;
  slug: string;
  bodyArea: string | null;
  description: string | null;
  sortOrder: number;
}

/**
 * A published exercise exactly as the public pages consume it: every scalar
 * column plus the `category` (full row) and `services` (published services)
 * relations included by the detail page.
 */
export interface CatalogExercise {
  id: string;
  categoryId: string | null;
  title: string;
  slug: string;
  purpose: string | null;
  summary: string;
  instructions: string;
  frequency: string | null;
  equipment: string | null;
  imageUrl: string | null;
  videoUrl: string | null;
  youtubeUrl: string | null;
  precautions: string | null;
  attribution: string | null;
  featured: boolean;
  status: string;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
  category: CatalogExerciseCategory | null;
  services: { slug: string; name: string; tagline: string | null }[];
}

/**
 * A published service exactly as the public pages consume it: every scalar
 * column plus the `category` ref and the published `exercises` relation
 * (ordered, capped at 4) included by the detail page.
 */
export interface CatalogService {
  id: string;
  categoryId: string | null;
  name: string;
  slug: string;
  tagline: string | null;
  summary: string;
  description: string;
  conditions: string; // JSON string[] — parsed via parseJsonArray
  approach: string | null;
  faqs: string; // JSON FaqItem[] — parsed via parseJsonArray
  imageUrl: string | null;
  featured: boolean;
  status: string;
  seoTitle: string | null;
  seoDescription: string | null;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
  category: ServiceCategoryRef | null;
  exercises: {
    slug: string;
    title: string;
    summary: string;
    category: { name: string } | null;
  }[];
}

/** Opening hours per weekday (0 = Sunday), mirroring OperatingHour rows. */
export interface BakedDayHours {
  dayOfWeek: number;
  isOpen: boolean;
  sessions: Session[];
}

/**
 * A published therapist exactly as the public team page consumes it — the
 * therapist rows supplied and approved by the clinic (Q08–Q10 + doctors board).
 */
export interface CatalogTherapist {
  id: string;
  name: string;
  slug: string;
  title: string | null;
  qualifications: string | null;
  experienceYears: number | null;
  bio: string | null;
  languages: string; // JSON string[]
  expertise: string; // JSON string[]
  photoUrl: string | null;
  status: string;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

/* ------------------------------------------------------ service categories */

export const BAKED_SERVICE_CATEGORIES: (CatalogServiceCategorySeed & {
  id: string;
})[] = [
  {
    id: "svc-cat-orthopaedic",
    name: "Orthopaedic & Musculoskeletal Care",
    slug: "orthopaedic",
    description:
      "Assessment and physiotherapy for bones, joints, muscles, and post-surgical recovery.",
    sortOrder: 1,
    status: "published",
  },
  {
    id: "svc-cat-integrated-therapy",
    name: "Integrated & Advanced Therapies",
    slug: "integrated-therapy",
    description:
      "The centre's advanced treatment techniques — manual therapy, dry needling, cupping, IASTM, FDM, BFRT and taping — selected for each patient.",
    sortOrder: 2,
    status: "published",
  },
  {
    id: "svc-cat-sports",
    name: "Sports & Active Lifestyles",
    slug: "sports",
    description:
      "Rehabilitation and conditioning for people who train, play, or stay active.",
    sortOrder: 3,
    status: "published",
  },
  {
    id: "svc-cat-neurological",
    name: "Neurological & Balance Rehabilitation",
    slug: "neurological",
    description:
      "Movement, balance and function-focused rehabilitation for neurological conditions.",
    sortOrder: 4,
    status: "published",
  },
  {
    id: "svc-cat-pelvic-health",
    name: "Women's & Men's Pelvic Health",
    slug: "pelvic-health",
    description:
      "Antenatal, postnatal and pelvic-floor physiotherapy for women and men.",
    sortOrder: 5,
    status: "published",
  },
  {
    id: "svc-cat-specialist-programmes",
    name: "Specialist Rehabilitation Programmes",
    slug: "specialist-programmes",
    description:
      "Paediatric, geriatric, cardiorespiratory, oncology and group rehabilitation.",
    sortOrder: 6,
    status: "published",
  },
  {
    id: "svc-cat-inpatient-daycare",
    name: "In-Patient & Day Care",
    slug: "inpatient-daycare",
    description:
      "Structured rehabilitation at the centre, in in-patient and day-care formats.",
    sortOrder: 7,
    status: "published",
  },
];

interface CatalogServiceCategorySeed {
  name: string;
  slug: string;
  description: string;
  sortOrder: number;
  status: string;
}

/* ----------------------------------------------------- exercise categories */

export const BAKED_EXERCISE_CATEGORIES: CatalogExerciseCategory[] = [
  {
    id: "ex-cat-neck-upper-back",
    name: "Neck & Upper Back",
    slug: "neck-upper-back",
    bodyArea: "Neck, shoulders, upper back",
    description: null,
    sortOrder: 1,
  },
  {
    id: "ex-cat-shoulder",
    name: "Shoulder",
    slug: "shoulder",
    bodyArea: "Shoulders",
    description: null,
    sortOrder: 2,
  },
  {
    id: "ex-cat-lower-back-core",
    name: "Lower Back & Core",
    slug: "lower-back-core",
    bodyArea: "Lower back and trunk",
    description: null,
    sortOrder: 3,
  },
  {
    id: "ex-cat-hip-glutes",
    name: "Hip & Glutes",
    slug: "hip-glutes",
    bodyArea: "Hips and glutes",
    description: null,
    sortOrder: 4,
  },
  {
    id: "ex-cat-knee",
    name: "Knee",
    slug: "knee",
    bodyArea: "Knees",
    description: null,
    sortOrder: 5,
  },
  {
    id: "ex-cat-ankle-foot",
    name: "Ankle & Foot",
    slug: "ankle-foot",
    bodyArea: "Ankles, feet, calves",
    description: null,
    sortOrder: 6,
  },
];

/* ------------------------------------------------------------- therapists */

/**
 * The clinic's treating physiotherapists — details supplied and approved for
 * publication by the clinic (content brief Q08–Q10; doctors board).
 */
export const BAKED_THERAPISTS: CatalogTherapist[] = [
  {
    id: "baked-therapist-dr-v-bharat",
    name: "Dr. V. Bharat",
    slug: "dr-v-bharat",
    title: "Founder & Chief Physiotherapist",
    qualifications: "MPT (Sports), FOMT · CMT/COMT, CDNT, CCT, CKTT · Certified in FDM therapy & chiropractic approach",
    experienceYears: null,
    bio:
      "Dr. Bharat founded Raphael Physiotherapy & Rehabilitation Centre on a root-cause-first philosophy — understanding why a problem developed, not just where it hurts. He leads the centre's sports physiotherapy and integrated manual therapy practice, combining established physiotherapy with advanced techniques — dry needling, cupping, IASTM, the Fascial Distortion Model (FDM), blood-flow restriction training (BFRT) and chiropractic approaches — selected for each patient's condition and recovery goals.",
    languages: JSON.stringify(["English", "Telugu"]),
    expertise: JSON.stringify([
      "Sports physiotherapy",
      "Integrated manual therapy",
      "Dry needling",
      "Cupping therapy",
      "Fascial Distortion Model (FDM)",
      "IASTM",
      "Blood-flow restriction training (BFRT)",
      "Chiropractic approaches",
      "Individualised rehabilitation",
    ]),
    photoUrl: null,
    status: "published",
    sortOrder: 1,
    createdAt: BAKED_CONTENT_DATE,
    updatedAt: BAKED_CONTENT_DATE,
  },
  {
    id: "baked-therapist-dr-d-roja-vandana",
    name: "Dr. D. Roja Vandana",
    slug: "dr-d-roja-vandana",
    title: "Senior Physiotherapist",
    qualifications: "BPT, FNMT · COMT, CDNT, CCT, CKTT, CYT · Certified women's-health & pelvic-floor rehabilitation practitioner",
    experienceYears: null,
    bio:
      "Dr. Roja Vandana leads the centre's women's health and pelvic-floor rehabilitation practice. Her work spans antenatal and postnatal rehabilitation, pelvic-health physiotherapy and oncology rehabilitation support, with additional certified training in manual therapy, advanced dry needling, cupping, kinesiology taping, yoga therapy, fitness, diet and nutrition.",
    languages: JSON.stringify(["English", "Telugu"]),
    expertise: JSON.stringify([
      "Advanced dry needling",
      "Women's health & rehabilitation",
      "Antenatal & postnatal rehab",
      "Oncology rehabilitation",
      "Pelvic-floor rehabilitation",
      "Manual therapy",
      "Cupping",
      "Kinesiology taping",
      "Yoga therapy",
      "Diet & nutrition",
    ]),
    photoUrl: null,
    status: "published",
    sortOrder: 2,
    createdAt: BAKED_CONTENT_DATE,
    updatedAt: BAKED_CONTENT_DATE,
  },
  {
    id: "baked-therapist-dr-g-sunil-kumar",
    name: "Dr. G. Sunil Kumar",
    slug: "dr-g-sunil-kumar",
    title: "Consultant Physiotherapist",
    qualifications: "BPT, FOMT · COMT, CDNT, CCT, CKTT",
    experienceYears: null,
    bio:
      "Dr. Sunil Kumar is a consultant physiotherapist at the centre, working across outpatient musculoskeletal care and the centre's structured rehabilitation programmes, with certified training in integrated manual therapy, dry needling, cupping and kinesiology taping.",
    languages: JSON.stringify(["English", "Telugu"]),
    expertise: JSON.stringify([
      "Manual therapy",
      "Dry needling",
      "Cupping",
      "Kinesiology taping",
      "Musculoskeletal physiotherapy",
    ]),
    photoUrl: null,
    status: "published",
    sortOrder: 3,
    createdAt: BAKED_CONTENT_DATE,
    updatedAt: BAKED_CONTENT_DATE,
  },
];

/* -------------------------------------------------------------- exercises */

interface ExerciseSeed {
  slug: string;
  title: string;
  categorySlug: string;
  purpose: string;
  summary: string;
  instructions: string;
  equipment: string;
  precautions: string;
  featured: boolean;
  relatedServiceSlugs: string[];
}

const EXERCISE_SEEDS: ExerciseSeed[] = [
  {
    slug: "chin-tuck",
    title: "Chin Tuck",
    categorySlug: "neck-upper-back",
    purpose:
      "A gentle mobility exercise for the neck, often used in desk-work and posture-related programmes.",
    summary:
      "A slow, controlled movement that draws the head back over the shoulders — commonly taught for neck stiffness and posture education.",
    instructions:
      "Sit or stand comfortably, looking straight ahead.\nDraw your chin straight back — as if making a double chin — while keeping your eyes level.\nHold for a few seconds, feeling a light stretch at the back of the neck.\nRelease slowly and repeat.",
    equipment: "None",
    precautions:
      "Keep the movement small and pain-free. Stop and tell your therapist if you feel dizziness, tingling, or discomfort spreading to the arms.",
    featured: true,
    relatedServiceSlugs: ["outpatient-physiotherapy", "back-neck-pain-care"],
  },
  {
    slug: "shoulder-blade-squeeze",
    title: "Shoulder Blade Squeeze",
    categorySlug: "shoulder",
    purpose:
      "Activates the muscles between the shoulder blades — a common starting point for shoulder and upper-back programmes.",
    summary:
      "A controlled squeeze of the shoulder blades together, teaching the upper back to support the shoulder during daily activity.",
    instructions:
      "Sit tall with arms relaxed at your sides.\nGently draw your shoulder blades back and down, as if pinching a pencil between them.\nHold for five to ten seconds, breathing normally.\nRelease slowly and repeat.",
    equipment: "None",
    precautions:
      "Keep the neck relaxed — the movement should come from the upper back, not the shoulders shrugging upwards.",
    featured: true,
    relatedServiceSlugs: ["outpatient-physiotherapy", "back-neck-pain-care", "orthopaedic-physiotherapy"],
  },
  {
    slug: "cat-cow-stretch",
    title: "Cat–Cow Movement",
    categorySlug: "lower-back-core",
    purpose:
      "A rhythmic mobility exercise for the whole spine, frequently included early in lower-back programmes.",
    summary:
      "A slow alternation between rounding and arching the back while on all fours, moving each part of the spine in turn.",
    instructions:
      "Start on hands and knees with hands under shoulders and knees under hips.\nExhale and gently round the spine upwards, letting the head drop.\nInhale and let the belly ease downwards, lifting the chest and tailbone.\nMove slowly between the two positions.",
    equipment:
      "A cushion or folded towel under the knees if the floor is uncomfortable",
    precautions:
      "Keep the range small if your back is irritable. Avoid after certain spinal surgeries unless your therapist has cleared it.",
    featured: true,
    relatedServiceSlugs: ["back-neck-pain-care"],
  },
  {
    slug: "knee-to-chest-stretch",
    title: "Knee-to-Chest Stretch",
    categorySlug: "lower-back-core",
    purpose: "A gentle stretch for the lower back and hips.",
    summary:
      "Lying on your back, one knee is drawn towards the chest at a time, easing tension along the lower back and buttock.",
    instructions:
      "Lie on your back with knees bent and feet flat.\nBring one knee towards your chest and hold it with both hands.\nHold for twenty to thirty seconds, breathing easily.\nLower the leg slowly and repeat on the other side.",
    equipment: "A bed or exercise mat",
    precautions:
      "Keep the other foot on the floor for support. Ease off if you feel discomfort in the hip rather than a stretch.",
    featured: false,
    relatedServiceSlugs: ["back-neck-pain-care"],
  },
  {
    slug: "pelvic-tilt",
    title: "Pelvic Tilt",
    categorySlug: "lower-back-core",
    purpose:
      "Teaches conscious control of the lower-back and abdominal muscles — a foundation exercise for many back programmes.",
    summary:
      "While lying down, the lower back is gently flattened against the floor using the deep abdominal muscles.",
    instructions:
      "Lie on your back with knees bent and feet flat, arms by your sides.\nGently flatten the small of your back towards the floor by tightening the lower abdomen.\nHold for five to ten seconds while breathing normally.\nRelease and repeat.",
    equipment: "A bed or exercise mat",
    precautions:
      "The movement is small — your hips should not visibly lift. Stop if it provokes back pain.",
    featured: false,
    relatedServiceSlugs: ["outpatient-physiotherapy", "back-neck-pain-care", "post-surgical-rehabilitation"],
  },
  {
    slug: "glute-bridge",
    title: "Glute Bridge",
    categorySlug: "hip-glutes",
    purpose:
      "Strengthens the gluteal muscles while teaching the trunk to stay steady — used in hip, knee, and back programmes.",
    summary:
      "Lying on your back with knees bent, the hips are lifted until the body forms a straight line from knees to shoulders.",
    instructions:
      "Lie on your back with knees bent and feet flat, hip-width apart.\nPush through the heels and lift the hips until the body is straight from knees to shoulders.\nHold briefly at the top, then lower slowly with control.",
    equipment: "An exercise mat",
    precautions:
      "Lift only as high as you can keep the hips level. Stop if you feel pinching at the front of the hips.",
    featured: true,
    relatedServiceSlugs: ["orthopaedic-physiotherapy", "sports-injury-rehabilitation"],
  },
  {
    slug: "straight-leg-raise",
    title: "Straight Leg Raise",
    categorySlug: "knee",
    purpose:
      "Maintains and rebuilds quadriceps (front-of-thigh) strength while protecting the knee — common after knee surgery and injury.",
    summary:
      "Lying down, one leg is kept straight and lifted a small distance off the supporting surface, holding briefly.",
    instructions:
      "Lie on your back with one knee bent and the other leg straight.\nTighten the thigh of the straight leg, pointing the knee upwards.\nLift the straight leg to about the height of the bent knee.\nHold briefly, then lower with control.",
    equipment: "A bed or exercise mat",
    precautions:
      "Keep the lower back relaxed — the working leg does the lifting. Follow your therapist's guidance on repetitions after surgery.",
    featured: false,
    relatedServiceSlugs: ["post-surgical-rehabilitation", "orthopaedic-physiotherapy"],
  },
  {
    slug: "quad-set",
    title: "Quad Set",
    categorySlug: "knee",
    purpose:
      "A very early quadriceps activation exercise, often taught right after knee surgery or during flare-ups.",
    summary:
      "With the leg supported and straight, the thigh muscles are tightened to press the knee gently downwards — no visible movement.",
    instructions:
      "Sit or lie with the leg extended and supported.\nTighten the muscles on the front of the thigh, pressing the back of the knee down.\nHold for five to ten seconds.\nRelax completely and repeat.",
    equipment: "A rolled towel under the ankle (optional)",
    precautions:
      "The movement is muscular, not visible — the foot should stay still. Discontinue if it provokes knee pain.",
    featured: false,
    relatedServiceSlugs: ["post-surgical-rehabilitation"],
  },
  {
    slug: "ankle-pumps",
    title: "Ankle Pumps",
    categorySlug: "ankle-foot",
    purpose:
      "Keeps circulation moving and the calf muscles awake — commonly advised after surgery or long periods of rest.",
    summary:
      "A simple up-and-down pumping movement of the foot at the ankle, done slowly and repeatedly.",
    instructions:
      "Sit or lie with the leg supported.\nPoint the foot downwards, then pull it up towards you, moving through the full comfortable range.\nKeep the movement slow and rhythmic.",
    equipment: "None",
    precautions:
      "Keep it pain-free. If advised after surgery, follow the schedule your clinical team gave you.",
    featured: true,
    relatedServiceSlugs: ["post-surgical-rehabilitation", "inpatient-daycare-rehabilitation"],
  },
  {
    slug: "wall-calf-stretch",
    title: "Wall Calf Stretch",
    categorySlug: "ankle-foot",
    purpose: "Maintains calf length — relevant for walking, stairs, and ankle stiffness.",
    summary:
      "With hands on a wall, one leg steps back and the heel is kept down to stretch the calf.",
    instructions:
      "Stand facing a wall with hands on it for support.\nStep one foot back, keeping it flat on the floor and that knee straight.\nLean gently forward until a stretch is felt in the calf of the back leg.\nHold for twenty to thirty seconds, then change sides.",
    equipment: "A wall or sturdy support",
    precautions:
      "Keep the back heel down and the toes pointing forward. Ease off if the stretch becomes sharp.",
    featured: false,
    relatedServiceSlugs: ["sports-injury-rehabilitation", "neurological-rehabilitation"],
  },
];

/* -------------------------------------------------------------- services */

interface ServiceSeed {
  slug: string;
  name: string;
  categorySlug: string;
  tagline: string;
  summary: string;
  description: string;
  conditions: string[];
  approach: string;
  faqs: FaqItem[];
  imageUrl: string;
  featured: boolean;
  sortOrder: number;
  seoTitle?: string;
  seoDescription?: string;
}

const SERVICE_SEEDS: ServiceSeed[] = [
  {
    slug: "outpatient-physiotherapy",
    imageUrl: "/images/photo-manual-therapy.jpg",
    name: "Outpatient Physiotherapy & Personalised Care",
    categorySlug: "orthopaedic",
    tagline:
      "Assessment-led care for back, neck, joint, muscle and nerve pain — walk in, no referral needed",
    summary:
      "The centre's core service: a comprehensive outpatient assessment that looks for the root cause of your pain, followed by a treatment plan designed for your condition, your life and your recovery goals.",
    description:
      "Physiotherapy is more than the machines and generic exercises. Every pain is different, and so is every person — which is why care here begins with a comprehensive, individualised assessment rather than a routine.\n\nWe listen to how the problem started, look at your daily activities, movement, medical history and previous injuries, and bring those observations together to identify the likely causes and contributing factors. Treatment is then designed for your specific case — combining conventional physiotherapy with advanced techniques where clinically appropriate — and reviewed as you progress.\n\nYou can walk in directly after an issue or injury: no prior specialist consultation or referral is required. If our assessment identifies findings that need medical investigation, we will guide you to the appropriate healthcare professional.",
    conditions: [
      "Back and neck pain",
      "Sciatica and radiating pain",
      "Disc-related symptoms",
      "Joint and muscle pain",
      "Posture-related strain",
      "Nerve-related pain and stiffness",
      "Post-fracture stiffness",
      "Everyday aches that keep returning",
    ],
    approach:
      "Listen and understand your history, assess movement and function, design a personalised plan, review progress at every stage, and follow through with guidance that helps recovery hold.",
    faqs: [
      {
        question: "Do I need a doctor's referral to visit?",
        answer:
          "No. You can walk in for an initial physiotherapy consultation and assessment during clinic hours. If our assessment identifies findings that need medical investigation or specialist care, we will guide you to the appropriate healthcare professional.",
      },
      {
        question: "What does an initial consultation cost?",
        answer:
          "The initial consultation is ₹300. Treatment charges depend on your condition and the recommended plan — the physiotherapist explains the approach and applicable fees after your assessment.",
      },
    ],
    featured: true,
    sortOrder: 1,
    seoTitle: "Outpatient Physiotherapy in Rajamahendravaram",
    seoDescription:
      "Assessment-led, personalised outpatient physiotherapy at Raphael Physiotherapy & Rehabilitation Centre, Jampet Road, Rajamahendravaram. Walk-ins welcome — no referral needed.",
  },
  {
    slug: "back-neck-pain-care",
    imageUrl: "/images/photo-band-gym.jpg",
    name: "Back & Neck Pain Care",
    categorySlug: "orthopaedic",
    tagline: "Care for the most common reasons people seek physiotherapy",
    summary:
      "Structured assessment and graded care for back and neck complaints — from cervical and lumbar spondylosis to disc-related symptoms, headaches and jaw problems — with a focus on understanding triggers and restoring comfortable movement.",
    description:
      "Back and neck pain are among the most common reasons people visit a physiotherapist. Care begins with an assessment to understand the pattern — what eases it, what provokes it, and how it affects sleep, work, and daily activity.\n\nThe programme covers the full range of spine-related concerns: cervical and lumbar spondylitis and spondylosis, disc bulge and prolapse, sciatica and radiating symptoms, cervicogenic headache, jaw (TMJ) dysfunction, myofascial pain, SI-joint problems and postural or movement-pattern difficulties.\n\nA typical plan combines graded movement, mobility work, postural education for your actual daily routine, and simple strategies to manage flare-ups. The goal is comfortable, confident movement — not just short-term relief.",
    conditions: [
      "Cervical & lumbar spondylitis / spondylosis",
      "Disc bulge & disc prolapse",
      "Sciatica & radiating pain",
      "Radiculopathy & radiculopathy-like symptoms",
      "Cervicogenic headache & trapeziitis",
      "TMJ (jaw) dysfunction",
      "Myofascial pain syndromes",
      "SI-joint dysfunction",
      "Posture & movement-pattern problems",
    ],
    approach:
      "Assessment, education about your pain pattern, graded exercise, and practical changes to the activities that matter to you.",
    faqs: [
      {
        question:
          "Can physiotherapy help disc bulges, sciatica and radiating pain?",
        answer:
          "Yes. Many people with disc-related symptoms, sciatica and radiating pain improve with a carefully selected physiotherapy and rehabilitation programme. We assess the history, movement, symptoms and nerve-related findings before designing treatment. If an examination indicates a need for medical investigation, we guide the patient accordingly.",
      },
      {
        question: "Is exercise safe when my back hurts?",
        answer:
          "For most common back pain, carefully graded movement is part of recovery — but the right starting point differs for everyone, which is why it is assessed first.",
      },
    ],
    featured: false,
    sortOrder: 2,
    seoTitle: "Back & Neck Pain Physiotherapy — Rajamahendravaram",
    seoDescription:
      "Assessment and graded physiotherapy care for back and neck pain, disc-related symptoms and sciatica at Raphael Physiotherapy & Rehabilitation Centre, Rajamahendravaram.",
  },
  {
    slug: "orthopaedic-physiotherapy",
    imageUrl: "/images/photo-manual-therapy.jpg",
    name: "Orthopaedic Physiotherapy",
    categorySlug: "orthopaedic",
    tagline: "Assessment and treatment for joints, muscles, and movement",
    summary:
      "Physiotherapy assessment and treatment for musculoskeletal concerns — from persisting joint discomfort and arthritis to frozen shoulders, elbow and wrist complaints, and post-fracture stiffness.",
    description:
      "Orthopaedic physiotherapy focuses on how your bones, joints, muscles, and ligaments work together. A session typically begins with a physical assessment and a conversation about your daily demands — work, walking, stairs, sleep — before a treatment plan is drawn up.\n\nThe programme covers arthritis-related joint pain and mobility concerns, frozen shoulder and rotator-cuff injuries, tennis and golfer's elbow, wrist and hand problems such as carpal tunnel syndrome, trigger finger and De Quervain's thumb, post-fracture stiffness and joint adhesions, and scoliosis- and kyphosis-related rehabilitation.\n\nTreatment may combine manual therapy, graded exercise programmes, mobility work, and advice on managing symptoms at home. The plan is reviewed as you progress.",
    conditions: [
      "Osteoarthritis & arthritis-related joint pain",
      "Rheumatoid arthritis-related mobility concerns",
      "Frozen shoulder & rotator-cuff injuries",
      "Tennis elbow & golfer's elbow",
      "Carpal tunnel syndrome & wrist complaints",
      "Trigger finger, mallet finger & De Quervain's thumb",
      "Post-fracture stiffness & joint adhesions",
      "Scoliosis & kyphosis rehabilitation",
      "Tendon complaints",
    ],
    approach:
      "Assessment first, then a structured plan: manual therapy where useful, progressive exercise, and clear guidance on what you can safely do at home between visits.",
    faqs: [
      {
        question: "What should I bring to my first visit?",
        answer:
          "Any relevant reports — X-rays, scans, discharge summaries, or a list of current medication — and comfortable clothing you can move in.",
      },
      {
        question: "Do I need a doctor's referral?",
        answer:
          "You may book directly. If you are recovering from surgery, bring the surgeon's instructions so your programme respects them.",
      },
    ],
    featured: false,
    sortOrder: 3,
    seoTitle: "Orthopaedic Physiotherapy in Rajamahendravaram",
    seoDescription:
      "Orthopaedic physiotherapy assessment and treatment at Raphael Physiotherapy & Rehabilitation Centre, Jampet Road, Rajamahendravaram.",
  },
  {
    slug: "advanced-therapeutic-techniques",
    imageUrl: "/images/photo-treatment-room.jpg",
    name: "Advanced Therapeutic Techniques",
    categorySlug: "integrated-therapy",
    tagline:
      "Manual therapy, dry needling, cupping, IASTM, FDM, BFRT and therapeutic taping",
    summary:
      "The centre's specialised treatment toolkit — integrated manual therapy, dry needling, cupping, instrument-assisted methods and therapeutic taping — selected for each patient after assessment, never as a routine.",
    description:
      "Alongside conventional physiotherapy, the centre offers a broad range of advanced therapeutic approaches. Which technique suits a particular condition, age, ability and recovery goal is a clinical decision made at assessment.\n\nIntegrated manual & movement-based therapy — Maitland, Mulligan and Cyriax mobilisation; chiropractic and osteopathic approaches; joint mobilisation; neurodynamics / neural mobilisation; soft-tissue and myofascial mobilisation; myofascial decompression.\n\nDry needling — trigger-point dry needling, Functional Integrated Dry Needling (FIDN), Neuro Musculoskeletal Dry Needling (NMDN), and stimulation-assisted needling using TENS or microcurrent where appropriate.\n\nCupping & decompression — static, dynamic and electro-cupping; myofascial decompression.\n\nInstrument-assisted & specialist methods — IASTM (Instrument-Assisted Soft Tissue Mobilisation), the Fascial Distortion Model (FDM), and blood-flow restriction training (BFRT).\n\nTherapeutic taping — kinesiology, rigid and athletic taping.\n\nConventional modalities — interferential therapy (IFT), TENS, ultrasound, laser, heat and cryotherapy — alongside individually planned therapeutic exercise, movement and postural retraining, gait and balance work, sports-specific conditioning and yoga therapy.",
    conditions: [
      "Myofascial pain & muscle stiffness",
      "Joint stiffness & restricted movement",
      "Sports & overuse injuries",
      "Persistent pain after injury",
      "Post-surgical & post-fracture stiffness",
      "Nerve-related symptoms (as assessed)",
    ],
    approach:
      "Every technique is chosen to match the assessment findings — your condition, history and recovery goals decide the toolkit, not the other way round.",
    faqs: [
      {
        question: "Is dry needling or cupping suitable for everyone?",
        answer:
          "Not necessarily. Suitability depends on your condition, medical history and assessment findings — the treating physiotherapist discusses what is appropriate, alternatives are always available, and no technique is used without your consent.",
      },
    ],
    featured: true,
    sortOrder: 4,
    seoTitle: "Advanced Physiotherapy Techniques — Rajamahendravaram",
    seoDescription:
      "Manual therapy, dry needling, cupping, IASTM, FDM, BFRT and therapeutic taping at Raphael Physiotherapy & Rehabilitation Centre, Rajamahendravaram.",
  },
  {
    slug: "sports-injury-rehabilitation",
    imageUrl: "/images/photo-therapist-band.jpg",
    name: "Sports Injury Rehabilitation",
    categorySlug: "sports",
    tagline: "From first assessment back to confident movement",
    summary:
      "Rehabilitation for sports and activity-related injuries — sprains, strains, tendon complaints and ligament injuries — with return-to-activity conditioning built around your sport.",
    description:
      "Sports injuries benefit from rehabilitation that respects both healing tissue and your goals. Whether you run, play club sport, cycle, or simply refuse to slow down, the programme is built around the movements your activity demands.\n\nExpect an assessment of the injury and the way you move, progressive strength and control work, load management guidance, and a graded path back to activity. Advanced options such as blood-flow restriction training (BFRT) and sport-specific conditioning are used where clinically appropriate.",
    conditions: [
      "Thrower's shoulder & elbow",
      "Groin pain & hip pain (trochanteric bursitis)",
      "Patellofemoral pain syndrome",
      "Osgood–Schlatter-related rehabilitation",
      "Shin splints",
      "Ankle sprains",
      "ACL, PCL, MCL & LCL injury rehabilitation",
      "Muscle strains, cramps & contusions",
      "Ligament sprains & soft-tissue injuries",
      "Plantar fasciitis & heel pain",
    ],
    approach:
      "Assessment, progressive loading, movement re-training, and a graded return to your sport or activity.",
    faqs: [
      {
        question: "Can I keep training while injured?",
        answer:
          "Often some form of training is possible — the assessment identifies what can be safely modified versus rested.",
      },
    ],
    featured: true,
    sortOrder: 5,
  },
  {
    slug: "post-surgical-rehabilitation",
    imageUrl: "/images/photo-gait-training.jpg",
    name: "Post-Fracture & Post-Surgical Rehabilitation",
    categorySlug: "orthopaedic",
    tagline: "Recovery support after surgery, fractures and major injuries",
    summary:
      "Structured rehabilitation after procedures such as joint replacement, ligament repair or fracture fixation — and for post-fracture stiffness — progressed at a pace that respects your surgical team's instructions.",
    description:
      "Rehabilitation after surgery or a fracture is a progressive process. If you are recovering from a joint replacement, ligament repair, spinal procedure or fracture fixation, your programme is built around your surgeon's protocol and your own recovery milestones.\n\nThe programme also covers post-fracture stiffness and immobility, amputee rehabilitation, burn and scar rehabilitation, postoperative cardiac and respiratory rehabilitation, and post-natal recovery.\n\nSessions typically progress from early mobility and swelling management, through strength and control work, towards the activities you need back — walking confidently, climbing stairs, returning to work or sport. Family members who will support you at home are welcome to join sessions.",
    conditions: [
      "Knee & hip replacement recovery",
      "ACL, PCL, MCL, LCL & meniscal rehabilitation",
      "Fracture rehabilitation & post-fracture stiffness",
      "Postoperative physiotherapy (incl. cardiac & respiratory)",
      "Amputee rehabilitation",
      "Burn & scar rehabilitation",
      "Post-natal rehabilitation",
    ],
    approach:
      "Protocol-aware progression: early mobility, swelling and pain management, then graded strengthening towards your daily activities, with home guidance at every stage.",
    faqs: [
      {
        question: "When should rehabilitation start after surgery?",
        answer:
          "Follow your surgical team's guidance — some protocols begin within days, others later. Bring your discharge summary so the plan can respect it.",
      },
    ],
    featured: true,
    sortOrder: 6,
    seoTitle: "Post-Surgical Rehabilitation — Rajamahendravaram",
    seoDescription:
      "Post-surgical physiotherapy rehabilitation after joint replacement, ligament repair, and fracture fixation in Rajamahendravaram.",
  },
  {
    slug: "neurological-rehabilitation",
    imageUrl: "/images/photo-gait-training.jpg",
    name: "Neurological Rehabilitation",
    categorySlug: "neurological",
    tagline: "Movement, balance, and everyday function",
    summary:
      "Function-focused rehabilitation for people living with neurological conditions — stroke and paralysis, spinal cord injury, Parkinson's, vertigo and more — in frequencies from day-care visits to in-patient programmes.",
    description:
      "Neurological rehabilitation supports people living with conditions such as stroke, spinal cord injury, Parkinson's disease, multiple sclerosis, Guillain–Barré syndrome, muscular dystrophy, facial palsy and peripheral neuropathy — as well as gait, balance and vestibular (vertigo) difficulties.\n\nSessions work on the practical building blocks of independence — sitting and standing balance, walking, transferring safely, and using the affected side in daily tasks.\n\nFamily members and caregivers are encouraged to be involved, so that progress made in sessions continues at home. Programmes are adjusted to stamina and ability, and can run as day-care visits or as part of an in-patient stay.",
    conditions: [
      "Stroke & paralysis rehabilitation",
      "Spinal cord injuries",
      "Parkinson's disease / Parkinsonism",
      "Cerebellar atrophy & balance difficulties",
      "Post-polio rehabilitation",
      "Guillain–Barré syndrome (GBS)",
      "ALS / motor neuron disease & multiple sclerosis",
      "Muscular dystrophy, myopathy & transverse myelitis",
      "Peripheral neuropathy & nerve injuries",
      "Facial palsy & Bell's palsy",
      "Vertigo & vestibular rehabilitation",
      "Gait & balance training",
      "Dementia / Alzheimer's functional & mobility support",
    ],
    approach:
      "Task-focused training, balance and gait work, caregiver involvement, and careful pacing — delivered in day-care or in-patient formats where suitable.",
    faqs: [
      {
        question: "Is neurological rehabilitation only for recent diagnoses?",
        answer:
          "No. People at different stages — recently discharged or living with longer-term conditions — can benefit from assessment and a tailored programme.",
      },
    ],
    featured: true,
    sortOrder: 7,
  },
  {
    slug: "womens-health-physiotherapy",
    imageUrl: "/images/photo-care-strength.jpg",
    name: "Women's Health Physiotherapy",
    categorySlug: "pelvic-health",
    tagline: "Antenatal, postnatal and pelvic-health physiotherapy for women",
    summary:
      "Specialised physiotherapy for women — antenatal and postnatal rehabilitation and ergonomics, diastasis recti, menstrual and pelvic pain, pelvic-floor dysfunction, and rehabilitation support alongside care for conditions such as PCOD, PCOS and endometriosis.",
    description:
      "Women's health physiotherapy addresses the specific ways pregnancy, childbirth, hormonal life stages and pelvic-floor function affect movement, comfort and daily life.\n\nCare begins with a sensitive, comprehensive assessment: your symptoms, pregnancy and childbirth history, any abdominal or pelvic surgery, previous injuries, movement patterns and relevant medical history.\n\nProgrammes cover antenatal and postnatal rehabilitation (including pregnancy, breastfeeding and postpartum ergonomics), diastasis recti, return to movement after childbirth, menstrual pain, bladder and bowel function, pelvic pain and pelvic-floor muscle dysfunction — with rehabilitation support alongside medical care for conditions such as endometriosis, PCOD and PCOS, and oncology rehabilitation support.\n\nThe pelvic-floor muscles support bladder and bowel control, pelvic-organ support, pelvic and trunk stability, and aspects of sexual function. Assessment-led, personalised pelvic-floor rehabilitation is at the heart of this care — never a generic routine.",
    conditions: [
      "Antenatal & postnatal rehabilitation",
      "Pregnancy, breastfeeding & postpartum ergonomics",
      "Diastasis recti",
      "Menstrual pain & pelvic pain",
      "Pelvic-floor muscle dysfunction (overactive / underactive)",
      "Urinary incontinence & urgency",
      "Chronic pelvic & perineal pain",
      "Postpartum return to movement & function",
      "Rehab support alongside PCOD / PCOS / endometriosis care",
    ],
    approach:
      "A sensitive, comprehensive assessment — symptoms, obstetric history, surgery, movement and daily activities — followed by a personalised programme that may include pelvic-floor rehabilitation, graded exercise and yoga therapy.",
    faqs: [
      {
        question: "Can I attend during pregnancy?",
        answer:
          "Yes. Antenatal physiotherapy and ergonomics — including safe exercise and preparation for childbirth — are part of this service. Always share your obstetric history and any medical instructions so the programme respects them.",
      },
      {
        question: "Are pelvic-floor concerns treated confidentially?",
        answer:
          "Yes — pelvic-health assessments and treatment are conducted privately and sensitively, one-to-one with the treating physiotherapist, and only with your informed consent.",
      },
    ],
    featured: true,
    sortOrder: 8,
    seoTitle: "Women's Health Physiotherapy — Rajamahendravaram",
    seoDescription:
      "Antenatal, postnatal and pelvic-floor physiotherapy at Raphael Physiotherapy & Rehabilitation Centre, Rajamahendravaram.",
  },
  {
    slug: "mens-pelvic-health",
    imageUrl: "/images/photo-treatment-room.jpg",
    name: "Men's & Pelvic-Floor Rehabilitation",
    categorySlug: "pelvic-health",
    tagline: "Pelvic-health physiotherapy for men — and pelvic-floor care for all",
    summary:
      "Physiotherapy for men's pelvic-health concerns and pelvic-floor dysfunction in both men and women — chronic pelvic pain, bladder and bowel function, tailbone pain and related conditions.",
    description:
      "Pelvic-floor problems are commonly assumed to be a women's issue — they are not. Pelvic-floor muscle dysfunction (overactive, underactive or hypertonic), chronic pelvic pain, bladder and bowel symptoms and related concerns affect men and women alike, and often respond to assessment-led physiotherapy.\n\nCare begins the way every programme here does — listening, then a comprehensive assessment of symptoms, pelvic muscle function, relevant history and daily activities.\n\nProgrammes address chronic pelvic and perineal pain, coccydynia (tailbone pain), pudendal neuralgia, urinary urgency, frequency and incontinence, constipation and obstructive defecation, and pelvic-floor symptoms associated with IBS — alongside men's-health concerns such as pelvic symptoms associated with chronic prostatitis or prostatodynia, obstructive voiding and related pain, always in coordination with appropriate medical care where needed.",
    conditions: [
      "Chronic pelvic & perineal pain",
      "Coccydynia (tailbone pain)",
      "Pudendal neuralgia",
      "Urinary urgency, frequency & incontinence",
      "Constipation & obstructive defecation",
      "Bowel & bladder dysfunction",
      "Pelvic-floor symptoms associated with IBS",
      "Men's pelvic-health concerns (as assessed)",
    ],
    approach:
      "Private, sensitive assessment first — then a personalised pelvic-floor rehabilitation programme with graded progress reviews.",
    faqs: [
      {
        question: "Is pelvic-floor rehabilitation really for men too?",
        answer:
          "Yes. The pelvic-floor muscles support bladder, bowel and sexual function in men as well as women, and dysfunction is treatable. Assessments are private and conducted only with informed consent.",
      },
    ],
    featured: false,
    sortOrder: 9,
    seoTitle: "Men's & Pelvic-Floor Rehabilitation — Rajamahendravaram",
    seoDescription:
      "Pelvic-health physiotherapy for men and women at Raphael Physiotherapy & Rehabilitation Centre, Rajamahendravaram.",
  },
  {
    slug: "specialist-rehabilitation-programmes",
    imageUrl: "/images/photo-rehab-gym.jpg",
    name: "Specialist Rehabilitation Programmes",
    categorySlug: "specialist-programmes",
    tagline: "Paediatric, geriatric, cardiorespiratory and group rehabilitation",
    summary:
      "Dedicated programmes beyond the core services — paediatric rehabilitation, geriatric care and falls prevention, cardiac and respiratory rehabilitation, oncology rehabilitation support and group rehabilitation.",
    description:
      "Beyond the centre's core musculoskeletal, neurological and pelvic-health services, dedicated programmes support specific groups.\n\nPaediatric rehabilitation — cerebral palsy, delayed motor milestones and developmental concerns, and birth-injury-related rehabilitation, with families involved in every programme.\n\nGeriatric rehabilitation — mobility, balance and falls-prevention work for age-related degenerative conditions, including functional support alongside conditions such as dementia and Alzheimer's.\n\nCardiorespiratory rehabilitation — cardiac rehabilitation after surgery or cardiac events, and respiratory rehabilitation for COPD and other breathing difficulties.\n\nOncology rehabilitation support — maintaining movement, strength and function during and after cancer care, in coordination with the treating medical team.\n\nGroup rehabilitation — guided group sessions where practising together adds motivation and rhythm to recovery.",
    conditions: [
      "Cerebral palsy",
      "Delayed motor milestones & developmental delay",
      "Birth-injury rehabilitation",
      "Geriatric mobility, balance & falls prevention",
      "Cardiac & postoperative cardiac rehabilitation",
      "COPD & respiratory rehabilitation",
      "Oncology rehabilitation support",
      "Group rehabilitation",
    ],
    approach:
      "Programmes built around the person and the family — paced to stamina, reviewed as progress develops, and coordinated with medical care where the condition requires it.",
    faqs: [
      {
        question: "Can families join paediatric sessions?",
        answer:
          "Yes — family and caregiver involvement is part of every paediatric programme, so progress made in sessions continues at home.",
      },
    ],
    featured: false,
    sortOrder: 10,
    seoTitle: "Specialist Rehabilitation Programmes — Rajamahendravaram",
    seoDescription:
      "Paediatric, geriatric, cardiorespiratory, oncology and group rehabilitation programmes at Raphael Physiotherapy & Rehabilitation Centre, Rajamahendravaram.",
  },
  {
    slug: "inpatient-daycare-rehabilitation",
    imageUrl: "/images/photo-inpatient-room.jpg",
    name: "In-Patient & Day Care Rehabilitation",
    categorySlug: "inpatient-daycare",
    tagline: "Structured rehabilitation at the centre",
    summary:
      "Structured rehabilitation programmes delivered at the centre in two formats — in-patient stays for people who need daily supported rehabilitation, and day care for those who attend sessions and return home the same day.",
    description:
      "The centre is set up for two complementary formats of rehabilitation.\n\nIn-patient rehabilitation is for people who benefit from staying at the centre — typically after surgery, a stroke, or an injury that needs daily supported rehabilitation. Days are structured around therapy sessions, rest, and planned progression, with family kept informed and involved in discharge planning.\n\nDay care rehabilitation suits people who are medically stable at home but need intensive, regular input — attending scheduled sessions through the day and returning home in the evening.\n\nWhich format fits is a clinical decision made with the patient and family. Speak to the centre directly to discuss a specific situation.",
    conditions: [
      "Post-surgical recovery requiring daily rehabilitation",
      "Stroke and neurological rehabilitation phases",
      "Recovery after prolonged hospital stays",
      "Deconditioning and mobility decline",
    ],
    approach:
      "A daily structure of physiotherapy and rehabilitation sessions, monitored progression, caregiver training, and planned discharge to home routines.",
    faqs: [
      {
        question: "How do I know whether in-patient or day care is suitable?",
        answer:
          "That depends on the clinical situation. Call the centre and describe it — the team will advise which format fits and what an admission would involve.",
      },
      {
        question: "Can family stay or visit?",
        answer:
          "Family involvement is part of the rehabilitation plan, especially for in-patient stays. Ask the centre about visiting arrangements.",
      },
    ],
    featured: false,
    sortOrder: 11,
  },
];

/* --------------------------------------------------------- derived layers */

const serviceCategoryBySlug = new Map(
  BAKED_SERVICE_CATEGORIES.map((c) => [c.slug, c])
);
const exerciseCategoryBySlug = new Map(
  BAKED_EXERCISE_CATEGORIES.map((c) => [c.slug, c])
);
const serviceSeedBySlug = new Map(SERVICE_SEEDS.map((s) => [s.slug, s]));

/**
 * Published exercises with their category and related-service relations
 * filled in — exactly what the exercise pages consume.
 */
export const BAKED_EXERCISES: CatalogExercise[] = EXERCISE_SEEDS.map(
  (e, index) => {
    const category = exerciseCategoryBySlug.get(e.categorySlug) ?? null;
    const services = e.relatedServiceSlugs
      .map((slug) => serviceSeedBySlug.get(slug))
      .filter((s): s is ServiceSeed => Boolean(s))
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((s) => ({ slug: s.slug, name: s.name, tagline: s.tagline }));
    return {
      id: `baked-exercise-${e.slug}`,
      categoryId: category?.id ?? null,
      title: e.title,
      slug: e.slug,
      purpose: e.purpose,
      summary: e.summary,
      instructions: e.instructions,
      frequency: null, // only set when specifically approved by the clinic
      equipment: e.equipment,
      imageUrl: null,
      videoUrl: null,
      youtubeUrl: null,
      precautions: e.precautions,
      attribution: null,
      featured: e.featured,
      status: "published",
      sortOrder: index + 1,
      createdAt: BAKED_CONTENT_DATE,
      updatedAt: BAKED_CONTENT_DATE,
      category,
      services,
    };
  }
);

/**
 * Published services with their category ref and related-exercise relations
 * (published exercises that point back at the service, capped at 4 — the
 * same shape the service detail page's Prisma include returns).
 */
export const BAKED_SERVICES: CatalogService[] = SERVICE_SEEDS.map((s) => {
  const category = serviceCategoryBySlug.get(s.categorySlug) ?? null;
  const exercises = BAKED_EXERCISES.filter((e) =>
    e.services.some((rel) => rel.slug === s.slug)
  ).map((e) => ({
    slug: e.slug,
    title: e.title,
    summary: e.summary,
    category: e.category ? { name: e.category.name } : null,
  }));
  return {
    id: `baked-service-${s.slug}`,
    categoryId: category?.id ?? null,
    name: s.name,
    slug: s.slug,
    tagline: s.tagline,
    summary: s.summary,
    description: s.description,
    conditions: JSON.stringify(s.conditions),
    approach: s.approach,
    faqs: JSON.stringify(s.faqs),
    imageUrl: s.imageUrl,
    featured: s.featured,
    status: "published",
    seoTitle: s.seoTitle ?? null,
    seoDescription: s.seoDescription ?? null,
    sortOrder: s.sortOrder,
    createdAt: BAKED_CONTENT_DATE,
    updatedAt: BAKED_CONTENT_DATE,
    category: category ? { name: category.name, slug: category.slug } : null,
    exercises,
  };
});

/* --------------------------------------------------------- operating hours */

/** Clinic-confirmed hours: Monday–Saturday 9:00 AM – 8:00 PM; Sunday closed. */
export const BAKED_HOURS: BakedDayHours[] = Array.from(
  { length: 7 },
  (_, day) => ({
    dayOfWeek: day,
    isOpen: day !== 0, // Sunday closed
    sessions:
      day === 0
        ? []
        : [{ start: "09:00", end: "20:00" }],
  })
);

/* ------------------------------------------------------------------- admins */

/**
 * The clinic's baked admin identities — the last-resort authorization list
 * for Firebase sign-ins on database-less deployments (Vercel).
 *
 * The seed creates the same identity in SQLite from ADMIN_EMAIL/ADMIN_NAME
 * (defaults below), and the Firebase Auth account for the primary email was
 * created from the same source — so "the email the clinic signs in with"
 * resolves identically on every tier: AdminUser row → ADMIN_FIREBASE_EMAILS
 * env → Firestore `admins` docs (scripts/firestore-seed.ts mirrors the rows)
 * → this constant. Firebase sign-in ALONE is never enough: the verified
 * email must match one of those tiers before a session is issued.
 */
export interface BakedAdmin {
  email: string;
  name: string;
  role: string; // "admin" | "staff"
}

export const BAKED_ADMINS: BakedAdmin[] = [
  {
    email: "admin@raphaelphysio.local",
    name: "Clinic Administrator",
    role: "admin",
  },
];

/* ------------------------------------------------- collected public reviews */

/**
 * Real patient reviews collected from the clinic's PUBLIC listings (see
 * SITE.publicListings) — shown verbatim, each attributed and linked to the
 * platform it was read from.
 *
 * PROVENANCE (honesty contract — do not weaken):
 * - Text is copied exactly as it appears on the public platform — never
 *   edited, rewritten or “improved”. Typos stay.
 * - Author names are stored ONLY when the platform itself published them;
 *   where Justdial shows only an anonymised reviewer, we store null and the
 *   UI says “a patient on Justdial” rather than inventing a name.
 * - Ratings are stored only when the platform attached one to that exact
 *   review.
 * - Collected with the clinic owner's approval (2026-11-21 review brief).
 * - The dormant Google Places API sync (src/lib/google-reviews.ts) remains
 *   the long-term path: once GOOGLE_PLACES_* env vars are set, freshly
 *   synced Google rows join this same cache automatically.
 */
export interface BakedReview {
  /** Stable id — the cache key in the GoogleReview table. */
  id: string;
  /** Author name as published by the platform, null when anonymised. */
  authorName: string | null;
  rating: number;
  /** The review text, verbatim. */
  text: string;
  /** Human-friendly “when” as shown by the platform, when it showed one. */
  relativeTime: string | null;
  /** ISO date, null when the platform did not publish a date. */
  postedAt: string | null;
  /** Where the review was read: "justdial" | "google_places" | … */
  source: string;
  /** Link to the public listing the review lives on. */
  sourceUrl: string;
  /** ISO timestamp when the review was collected/verified. */
  syncedAt: string;
}

/**
 * Full collected reviews — seeded into the GoogleReview cache AND served as
 * the database-less fallback. Both surfaces render them identically.
 */
export const BAKED_REVIEWS: BakedReview[] = [
  {
    id: "justdial-raphael-rvm-1",
    authorName: null,
    rating: 5,
    text: "Really this Raphael physiotherapy clinic rajamundry one of the best hospital in AP. Anyone come with problem definitely will cure 100% sure.",
    relativeTime: null,
    postedAt: null,
    source: "justdial",
    sourceUrl:
      "https://www.justdial.com/Rajahmundry/Raphael-Physiotherapy-Clinic-Opposite-Anandh-Regency-Beside-Sunstar-Hospital-Jam-Peta/9999PX883-X883-151231131539-I4S8_BZDET",
    syncedAt: "2026-11-21T00:00:00.000Z",
  },
];

/**
 * Short excerpts from other public reviews on the same listings. The
 * platform only surfaced these fragments to public search indexes, so the
 * full text — and the star rating — was never visible to the collector.
 * They are displayed ONLY as clearly-labelled excerpts with a link to the
 * full review where it was posted; they are never presented as complete
 * reviews and never given a rating.
 */
export interface BakedReviewExcerpt {
  /** The fragment, exactly as captured. */
  text: string;
  source: string;
  sourceUrl: string;
}

export const BAKED_REVIEW_EXCERPTS: BakedReviewExcerpt[] = [
  {
    text: "Best treatment for my Mother`s both knees replacement",
    source: "justdial",
    sourceUrl:
      "https://www.justdial.com/Rajahmundry/Raphael-Physiotherapy-Clinic-Opposite-Anandh-Regency-Beside-Sunstar-Hospital-Jam-Peta/9999PX883-X883-151231131539-I4S8_BZDET",
  },
  {
    text: "suffering from knee pain, I went so many hospitals",
    source: "justdial",
    sourceUrl:
      "https://www.justdial.com/Rajahmundry/Raphael-Physiotherapy-Clinic-Opposite-Anandh-Regency-Beside-Sunstar-Hospital-Jam-Peta/9999PX883-X883-151231131539-I4S8_BZDET",
  },
];

/* -------------------------------------------------------------- seed data */

/**
 * Plain seed shapes (no ids/relations) for prisma/seed.ts, so the database
 * and the baked fallback are populated from ONE definition of the content.
 */
export const SERVICE_SEED_ROWS = SERVICE_SEEDS;
export const EXERCISE_SEED_ROWS = EXERCISE_SEEDS;

/** Therapist seed rows — clinic-approved profiles, seeded as published. */
export const THERAPIST_SEED_ROWS = BAKED_THERAPISTS.map((t) => ({
  name: t.name,
  slug: t.slug,
  title: t.title,
  qualifications: t.qualifications,
  bio: t.bio,
  languages: t.languages,
  expertise: t.expertise,
  sortOrder: t.sortOrder,
}));
