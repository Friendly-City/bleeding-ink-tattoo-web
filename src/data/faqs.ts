/**
 * FAQ entries: shop policies, walk-ins, deposits, ages, aftercare basics.
 * All dynamic policy/contact values come from src/lib/constants.ts.
 */

import type { FAQ } from "@/types";
import { DEPOSIT_MIN, DEPOSIT_POLICY, POLICIES, SHOP } from "@/lib/constants";

export const FAQS: FAQ[] = [
  {
    question: "Do you take walk-ins?",
    answer:
      "Yes! Walk-ins are always welcome. That said, appointments are preferred, as booking ahead guarantees you a slot and lets your artist prepare the stencil. For larger custom work, we strongly recommend an appointment.",
  },
  {
    question: "How much is a tattoo?",
    answer:
      "It depends on size, detail, placement, and style. We publish starting prices on our Services and Pricing pages, and we quote every piece individually rather than posting flat hourly rates. Send us a message with your idea or stop in for a free consultation.",
  },
  {
    question: "What's the deposit?",
    answer: `The deposit is $${DEPOSIT_MIN}, ${DEPOSIT_POLICY}. It comes off the price of your final tattoo. Deposits secure your appointment slot and cover the artist's time for designing and preparing your stencil.`,
  },
  {
    question: "What's your cancellation policy?",
    answer: `Deposits are ${DEPOSIT_POLICY}. If you need to reschedule, please give us at least ${POLICIES.rescheduleNoticeHours} hours notice and we'll move your deposit to a new appointment date, one time only. Late cancellations or no-shows forfeit the deposit.`,
  },
  {
    question: "How old do you have to be?",
    answer: `${POLICIES.minAge}. Even where state law allows guardian consent, Bleeding Ink maintains a strict 18+ studio policy across the board. Please bring valid government-issued photo ID to every session.`,
  },
  {
    question: "Do you do coverups?",
    answer:
      "Coverups are a specialty. Bring a clear, well-lit photo of your existing tattoo and we'll tell you at the free consultation what's realistic. Some coverups can be done in one session; others need laser lightening first.",
  },
  {
    question: "Where are you located?",
    answer: `We're inside the ${SHOP.address.mall}, ${SHOP.address.street}, ${SHOP.address.city} ${SHOP.address.state} ${SHOP.address.zip}. Walk-ins are welcome during shop hours.`,
  },
  {
    question: "What are your hours?",
    answer:
      "Closed Sunday and Monday. Tuesday through Saturday, 11:00 AM to 7:00 PM. We occasionally adjust hours for private events, so call ahead or check our Facebook page for day-of updates.",
  },
  {
    question: "How do I book?",
    answer: `Use the Book page for a free consultation request, or call us at ${SHOP.phone.display} during shop hours. We respond to all inquiries within ${POLICIES.responseSla}.`,
  },
  {
    question: "Do you do piercings?",
    answer:
      "Currently we're focused on tattoo work, with no piercings at the moment. Check back later.",
  },
];

export function getFAQsByCategory(): { category: string; faqs: FAQ[] }[] {
  return [{ category: "General", faqs: FAQS }];
}
