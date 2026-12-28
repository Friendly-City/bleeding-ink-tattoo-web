/**
 * Evergreen local SEO tattoo guides for Bleeding Ink (Johnstown, PA).
 *
 * Single source of truth: every policy figure, deposit amount, phone number,
 * shop hour range, and starting price is pulled dynamically from constants,
 * services, and utils, never hardcoded here.
 */

import { getService } from "@/data/services";
import {
  DEPOSIT_MIN,
  DEPOSIT_POLICY,
  OG_IMAGE,
  POLICIES,
  SHOP,
} from "@/lib/constants";
import { formatUSD } from "@/lib/utils";

export interface GuideSection {
  id: string;
  number: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideRelatedLink {
  href: string;
  label: string;
  description: string;
}

export interface GuideArticle {
  slug: string;
  title: string;
  metaTitle: string;
  eyebrow: string;
  description: string;
  excerpt: string;
  readTime: string;
  publishedDate: string;
  modifiedDate: string;
  /** Raster PNG path under public/og/ for OG tags, sitemap, and Article JSON-LD. */
  image: string;
  keywords: string[];
  cta: {
    href: string;
    label: string;
    secondaryHref?: string;
    secondaryLabel?: string;
  };
  relatedLinks: GuideRelatedLink[];
  sections: GuideSection[];
}

const OPEN_DAYS = SHOP.hours
  .filter((h) => h.hours !== "Closed")
  .map((h) => h.day.slice(0, 3));
const OPEN_HOURS = SHOP.hours.find((h) => h.hours !== "Closed")?.hours ?? "";
const CLOSED_DAYS = SHOP.hours
  .filter((h) => h.hours === "Closed")
  .map((h) => h.day);

export const SHOP_HOURS_SUMMARY =
  OPEN_DAYS.length >= 2 && OPEN_HOURS
    ? `${OPEN_DAYS[0]}-${OPEN_DAYS[OPEN_DAYS.length - 1]} ${OPEN_HOURS}`
    : OPEN_HOURS;

const CLOSED_DAYS_TEXT =
  CLOSED_DAYS.length >= 2
    ? `${CLOSED_DAYS.slice(0, -1).join(", ")} and ${CLOSED_DAYS[CLOSED_DAYS.length - 1]}`
    : CLOSED_DAYS[0] ?? "select days";

const CUSTOM_SERVICE = getService("custom-tattoos");
const COVERUP_SERVICE = getService("coverups");
const COLOR_SERVICE = getService("color-work");
const CONSULT_SERVICE = getService("consultations");

function formatStarting(service: ReturnType<typeof getService>): string {
  return service?.startingPrice ?? "Quoted at consultation";
}

function priceFloor(service: ReturnType<typeof getService>): string {
  const raw = service?.startingPrice;
  return raw ? raw.replace(/^From\s+/i, "") : "a consultation quote";
}

const DEPOSIT_TEXT = `${formatUSD(DEPOSIT_MIN)} (${DEPOSIT_POLICY})`;
const LOCATION_TEXT = `${SHOP.address.mall} (${SHOP.address.street}, ${SHOP.address.city}, ${SHOP.address.state} ${SHOP.address.zip})`;

export const GUIDES: GuideArticle[] = [
  {
    slug: "first-tattoo-johnstown",
    title: "Your First Tattoo in Johnstown, PA",
    metaTitle: "First Tattoo Guide - Johnstown, PA",
    eyebrow: "First-Timer Guide · Cambria County",
    description: `What to expect before, during, and after your first tattoo at ${SHOP.name} in ${SHOP.address.mall}, ${SHOP.address.city}, ${SHOP.address.state}. Age rules, free consultations, ${formatUSD(DEPOSIT_MIN)} ${DEPOSIT_POLICY} deposits, prep tips, and aftercare.`,
    excerpt: `Everything local first-timers around Johnstown and Cambria County should know before stepping into the chair at ${SHOP.address.mall}.`,
    readTime: "5 min read",
    publishedDate: "2026-12-27",
    modifiedDate: "2026-12-27",
    image: OG_IMAGE,
    keywords: [
      "first tattoo johnstown pa",
      "getting a tattoo johnstown galleria",
      "tattoo prep tips cambria county",
      "walk in tattoo consultation johnstown",
      "first tattoo checklist pa",
      "bleeding ink first tattoo",
    ],
    cta: {
      href: "/book",
      label: "Book Free Consultation",
      secondaryHref: "/aftercare",
      secondaryLabel: "Read Aftercare Guide",
    },
    relatedLinks: [
      {
        href: "/aftercare",
        label: "Aftercare Guide",
        description: "Interactive healing stage tracker and printable care sheet for day 0 through settled ink.",
      },
      {
        href: "/pricing",
        label: "Honest Pricing",
        description: `Starting ranges, free consults, and how the ${formatUSD(DEPOSIT_MIN)} deposit applies.`,
      },
      {
        href: "/portfolio",
        label: "Studio Portfolio",
        description: "See healed custom black & grey, color, and coverup work done right here.",
      },
    ],
    sections: [
      {
        id: "before-you-book",
        number: "01",
        heading: "Know the shop rules before you walk in",
        paragraphs: [
          `Getting tattooed for the first time shouldn't feel intimidating or confusing. Whether you're driving in from Richland, Westmont, Windber, or right down the road in Cambria County, ${SHOP.name} sits inside ${LOCATION_TEXT} with straightforward hours and no attitude.`,
          `We're open ${SHOP_HOURS_SUMMARY} and closed ${CLOSED_DAYS_TEXT}. Appointments are preferred for custom pieces, and walk-ins are welcome for free consultations and smaller designs when chair time allows.`,
        ],
        bullets: [
          `Age & ID: ${POLICIES.minAge}. Bring a valid government-issued photo ID even if you look older, as we check every client.`,
          `Deposit: Locking in a session requires a ${DEPOSIT_TEXT} deposit, which comes straight off your final tattoo price.`,
          `Reschedules: Plans change, so give us at least ${POLICIES.rescheduleNoticeHours} hours notice and we'll transfer your deposit one time.`,
          `Questions before visiting? Call ${SHOP.phone.display} during shop hours or send a request online; we reply within ${POLICIES.responseSla}.`,
        ],
      },
      {
        id: "free-consultation",
        number: "02",
        heading: "Start with a free consultation",
        paragraphs: [
          `Every custom piece begins with a quick conversation (${CONSULT_SERVICE?.duration ?? "15-30 min"}, ${formatStarting(CONSULT_SERVICE).toLowerCase()}). You don't need finished artwork in hand; rough reference photos, screenshots, or even a short description are plenty for ${SHOP.owner} and the team to work from.`,
          `We'll look at where on your body the design makes the most sense, how big it needs to be to stay legible over time, and what budget fits cleanly before anything is drawn or scheduled.`,
        ],
        bullets: [
          "Save 3-5 reference images that show the mood, line weight, or shading style you like.",
          "Think about placement with daily clothes and sun exposure in mind: forearms, calves, and upper arms tend to be easier first sits than ribs or feet.",
          "Ask honest questions about pain, session length, and how color ages on your skin tone.",
        ],
      },
      {
        id: "prep-day",
        number: "03",
        heading: "How to prep on tattoo day",
        paragraphs: [
          "Most tough first sessions come down to skipping breakfast or showing up dehydrated. Taking care of the basics the night before makes the whole sit dramatically smoother.",
        ],
        bullets: [
          "Eat a real, balanced meal 1-2 hours before your appointment, as low blood sugar is the #1 reason first-timers feel lightheaded.",
          "Drink plenty of water starting the day before and skip heavy alcohol the night prior.",
          "Wear loose, dark, breathable clothing that exposes the placement area comfortably (for example, a tank top for upper arm work or shorts for a calf piece).",
          "Skip thick lotions or self-tanner on the area the morning of your session, and bring your photo ID plus a light snack for longer sits.",
        ],
      },
      {
        id: "in-the-chair",
        number: "04",
        heading: "What actually happens in the chair",
        paragraphs: [
          "Before a needle ever touches your skin, we prep a fresh sterile setup, clean and shave the area if needed, and place the stencil. Take your time looking in the mirror: checking posture straight-on matters, and moving a stencil takes two minutes, while wearing a crooked tattoo lasts forever.",
          `During the session, normal breathing and steady posture help your artist pull clean lines. If you need water, a stretch, or a breather, say so immediately; nobody expects you to tough it out silently. Payment options for your remaining balance (minus your ${formatUSD(DEPOSIT_MIN)} deposit): ${POLICIES.paymentMethods}.`,
        ],
      },
      {
        id: "after-your-session",
        number: "05",
        heading: "Healing and your touch-up window",
        paragraphs: [
          `Fresh ink is half the job; how you care for it over the next few weeks locks in crisp lines and saturated color. Follow the step-by-step washing, moisturizing, sun, and swimming rules on our aftercare page instead of guessing from random social media advice.`,
          `Once the tattoo has fully settled, reach out if any small spot healed light; touch-ups within ${POLICIES.touchUpWindow} are free with standard aftercare. If something ever feels swollen, hot, or wrong after day 3, call us right away at ${SHOP.phone.display} or check in with a doctor.`,
        ],
      },
    ],
  },
  {
    slug: "coverup-tattoo-guide",
    title: "Coverup Tattoo Guide: What Actually Works",
    metaTitle: "Coverup Tattoo Guide - Johnstown, PA",
    eyebrow: "Specialty Guide · Coverups & Reworks",
    description: `Honest local guide to coverup tattoos in ${SHOP.address.city}, ${SHOP.address.state}. Why scale and density matter, when laser lightening helps, what photos to bring, and how ${SHOP.name} quotes coverups.`,
    excerpt: "Old ink doesn't need to be stuck on you forever. Here's what actually hides it cleanly, and when we'll recommend laser lightening first.",
    readTime: "6 min read",
    publishedDate: "2026-12-27",
    modifiedDate: "2026-12-27",
    image: "/og/services.png",
    keywords: [
      "coverup tattoo guide johnstown pa",
      "how to cover up an old tattoo",
      "laser lightening before coverup",
      "tattoo rework cambria county",
      "dark tattoo coverup johnstown",
      "bleeding ink coverup guide",
    ],
    cta: {
      href: "/coverups",
      label: "Try Readiness Checker",
      secondaryHref: "/book?service=coverups",
      secondaryLabel: "Book Coverup Consult",
    },
    relatedLinks: [
      {
        href: "/coverups",
        label: "Coverups Page",
        description: "Browse verified coverup pieces and run the 4-question readiness checker.",
      },
      {
        href: "/artists/isiah-jackson",
        label: "Isiah Jackson",
        description: "Meet our owner and lead artist specializing in coverups and heavy black & grey.",
      },
      {
        href: "/pricing",
        label: "Pricing Breakdown",
        description: `Starting coverup range, ${formatUSD(DEPOSIT_MIN)} deposit rule, and consultation posture.`,
      },
    ],
    sections: [
      {
        id: "why-coverups-are-different",
        number: "01",
        heading: "Why covering old ink isn't like fresh skin",
        paragraphs: [
          "Tattoo pigment sits inside the dermis permanently, so fresh ink doesn't act like opaque wall paint on top of it. Instead, lighter tones and dark layers visually blend together through the skin. That's why trying to pack white, yellow, or flesh-tone pigment directly over solid black lettering almost always turns muddy once healed.",
          "A great coverup solves the problem with design, contrast, and smart layering so your eye locks onto the new artwork rather than hunting for what used to sit underneath.",
        ],
      },
      {
        id: "scale-and-density",
        number: "02",
        heading: "Scale 2-3× bigger and work with the old lines",
        paragraphs: [
          "Size is your biggest advantage on a coverup. Giving the new piece two to three times the footprint of the old tattoo opens up fresh surrounding skin for highlights, negative space, and crisp focal points.",
          "Just as important is texture and flow. Rather than fighting every existing straight bar head-on, we anchor rich shadows, petals, feathers, scales, fur, or architectural depth directly along the dark areas you already have.",
        ],
        bullets: [
          "Best ink palettes for concealing: deep blackwork, heavy greywash shading, dark crimsons, indigo, forest green, and cool purples.",
          "Tougher asks without prep: pale pastel palettes, delicate single-needle minimalist work, or squeezing a coverup into the exact same tiny footprint.",
          "Older, sun-faded pieces generally cover much more cleanly than freshly packed saturated black.",
        ],
      },
      {
        id: "when-laser-helps",
        number: "03",
        heading: "When laser lightening is the honest call",
        paragraphs: [
          "If a client walks into the Galleria wanting something light, open, or compact over dense solid black ink, the honest move isn't forcing a giant black blob onto their arm just to book a chair. A lot of coverups turn out ten times cleaner after one to three laser-lightening sessions.",
          "You don't always need full removal. Fading the darkest corners by even half dramatically expands your design choices, lets lighter color sit cleanly, and keeps the new piece smaller. We'll tell you straight up during your free consultation whether covering today makes sense or fading first saves you regret.",
        ],
      },
      {
        id: "photo-and-consult",
        number: "04",
        heading: "How to prepare for a Johnstown coverup consult",
        paragraphs: [
          `Whether you stop by ${LOCATION_TEXT} during ${SHOP_HOURS_SUMMARY} or submit online through our coverup booking option, a clean photo speeds everything up. We reply to online inquiries within ${POLICIES.responseSla}.`,
        ],
        bullets: [
          "Shoot in bright, indirect daylight, skipping overhead yellow bulbs, camera flash, and beauty filters.",
          "Hold the camera straight-on (not at a sharp angle) and step back far enough to show the surrounding bare skin.",
          "Measure the existing piece roughly in inches so we can judge scale honestly.",
          "Tell us what styles you genuinely like, not just what you think will hide the old tattoo, because you still have to wear the new piece every day.",
        ],
      },
      {
        id: "cost-and-policies",
        number: "05",
        heading: "Coverup starting prices, deposits, and rules",
        paragraphs: [
          `Coverup work requires more planning and layering than a simple fresh tattoo, which is why coverups start at ${priceFloor(COVERUP_SERVICE)} for smaller reworks, with final quotes always given in person at your free consultation after seeing the existing ink and skin texture.`,
          `When you're ready to lock a date, the ${DEPOSIT_TEXT} deposit applies directly to your balance. Need to move your session? Give us ${POLICIES.rescheduleNoticeHours}+ hours notice for a one-time transfer. Remember ${POLICIES.minAge}, and standard aftercare unlocks free touch-ups within ${POLICIES.touchUpWindow}.`,
        ],
      },
    ],
  },
  {
    slug: "tattoo-pricing-explained",
    title: "How Tattoo Pricing Works in Johnstown, PA",
    metaTitle: "Tattoo Pricing Explained - Johnstown, PA",
    eyebrow: "Pricing Guide · No Hidden Rates",
    description: `Straight breakdown of tattoo pricing at ${SHOP.name} in ${SHOP.address.city}, ${SHOP.address.state}: why we quote by the piece instead of hourly, current starting prices, ${formatUSD(DEPOSIT_MIN)} ${DEPOSIT_POLICY} deposits, and payment policies.`,
    excerpt: "No mystery hourly menus or surprise add-ons. Here's how tattoo quotes are actually built and what determines the cost of your piece.",
    readTime: "5 min read",
    publishedDate: "2026-12-27",
    modifiedDate: "2026-12-27",
    image: "/og/services.png",
    keywords: [
      "how much does a tattoo cost johnstown pa",
      "tattoo pricing explained cambria county",
      "tattoo deposit policy johnstown",
      "custom tattoo cost johnstown galleria",
      "coverup tattoo price johnstown",
      "bleeding ink pricing guide",
    ],
    cta: {
      href: "/pricing",
      label: "View Starting Prices",
      secondaryHref: "/book",
      secondaryLabel: "Book Free Consultation",
    },
    relatedLinks: [
      {
        href: "/pricing",
        label: "Pricing Overview",
        description: "See the side-by-side breakdown of deposit, consultation, and starting prices.",
      },
      {
        href: "/services",
        label: "Services",
        description: "Explore custom pieces, coverups, saturated color work, and free consults.",
      },
      {
        href: "/coverups",
        label: "Coverups",
        description: "Planning a rework or coverup? Check readiness before quoting.",
      },
    ],
    sections: [
      {
        id: "why-no-hourly-chart",
        number: "01",
        heading: "Why we don't post flat hourly rates",
        paragraphs: [
          POLICIES.pricingPosture,
          "Hourly charts sound tidy on a spreadsheet, yet in real life they reward the wrong thing. Clients end up watching the clock instead of focusing on clean lines, smart shading, and taking a breather when skin gets tired. Quoting by the piece means you know the real number up front before any stencil hits your skin.",
        ],
      },
      {
        id: "starting-prices",
        number: "02",
        heading: "Current starting points at Bleeding Ink",
        paragraphs: [
          `These are the published starting floors straight from our services sheet inside ${LOCATION_TEXT}. Simpler designs sit near the bottom of each range; larger scale, dense realism, or multi-session sleeves are quoted individually during your free consult.`,
        ],
        bullets: [
          `${CUSTOM_SERVICE?.name ?? "Custom Tattoos"}: ${formatStarting(CUSTOM_SERVICE)} (${CUSTOM_SERVICE?.duration ?? "varies by piece"}).`,
          `${COLOR_SERVICE?.name ?? "Color Work"}: ${formatStarting(COLOR_SERVICE)} (${COLOR_SERVICE?.duration ?? "varies by piece"}).`,
          `${COVERUP_SERVICE?.name ?? "Coverups"}: ${formatStarting(COVERUP_SERVICE)} (${COVERUP_SERVICE?.duration ?? "varies by piece"}).`,
          `${CONSULT_SERVICE?.name ?? "Free Consultations"}: ${formatStarting(CONSULT_SERVICE)} (${CONSULT_SERVICE?.duration ?? "15-30 min"}).`,
        ],
      },
      {
        id: "what-changes-a-quote",
        number: "03",
        heading: "What actually moves a tattoo quote",
        paragraphs: [
          "Two tattoos that both fit on a forearm can take completely different amounts of needle time, pigment, and prep. When we price your piece at consultation, five factors carry almost all the weight:",
        ],
        bullets: [
          "Size & canvas area: Bigger pieces cover more skin and take longer to shade smoothly.",
          "Detail & line density: Open bold silhouettes move fast; tight portraits, stippling, and fine filigree demand slower precision.",
          "Color packing vs. black & grey: Saturated multi-tone color requires extra passes and fresh pigment setup.",
          "Body placement: Flat, steady spots like outer arm or calf cooperate easily; ribs, hands, neck, and joints take extra stretch and care.",
          "Fresh skin vs. coverup/scar work: Working cleanly over old ink or scar tissue adds planning and denser layering.",
        ],
      },
      {
        id: "deposit-and-reschedules",
        number: "04",
        heading: "Deposits, payment methods, and reschedules",
        paragraphs: [
          `Once you approve your concept and price range, a ${DEPOSIT_TEXT} deposit locks your date on the calendar and covers custom drawing and stencil prep. That full ${formatUSD(DEPOSIT_MIN)} applies directly toward your balance when you finish the tattoo.`,
          `We accept ${POLICIES.paymentMethods.replace(/^C/, "c")}. Larger multi-session pieces are paid per session, and we don't offer installment plans. If something urgent comes up, give us at least ${POLICIES.rescheduleNoticeHours} hours notice to transfer your deposit once; late cancellations and no-shows forfeit it.`,
        ],
      },
      {
        id: "getting-an-accurate-quote",
        number: "05",
        heading: "How to get a firm number before committing",
        paragraphs: [
          `Skip guessing from online averages built for big-city studios. Drop into ${LOCATION_TEXT} during ${SHOP_HOURS_SUMMARY} for a quick in-person look, or send your references through our booking page. We respond within ${POLICIES.responseSla}.`,
          `Bring rough measurements in inches, a photo of the placement area (especially if we're working around old tattoos), and an honest budget if you have one, and we'll tell you right away what fits cleanly. Remember ${POLICIES.minAge}, and standard aftercare keeps you covered for free touch-ups within ${POLICIES.touchUpWindow} of healing.`,
        ],
      },
    ],
  },
];

export function getGuide(slug: string): GuideArticle | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
