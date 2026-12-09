import type { Metadata } from "next";
import { LeafBullet } from "@/components/mint";
import { CallToAction, Container, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "For Practice Managers and Staff",
  description:
    "What working with Mint means for the practice manager and the team: your staff stays in charge, Mint runs the AI agents, and staffing decisions stay with the practice.",
  alternates: { canonical: "/for-your-team" },
};

const points = [
  {
    title: "Your staff stays in charge",
    body: "Your staff steps in whenever a patient needs a person. Your scheduler approves facility postings, device rep requests, reschedules and cancellations before they go out, and your clinicians make clinical decisions.",
  },
  {
    title: "Staffing stays with the practice",
    body: "Mint does not hire, fire or manage your staff, and we do not recommend who should. A Desk takes on work that does not have an owner, so your team has fewer loose ends.",
  },
  {
    title: "We take on the work between jobs",
    body: "Referrals, recalls and surgery paperwork are part of everyone's job, so they end up being no one's. That is the work a Desk takes on: chasing the missing item, sending the reminder, following up when a reply is overdue.",
  },
  {
    title: "You approve what patients see",
    body: "We shape your practice's voice and write the messages, and you approve the outreach before it goes out. Every message goes from your practice to your own patients.",
  },
  {
    title: "You do not have to run the AI",
    body: "Setting up and managing an AI agent is not another task for the front desk. We set it up around your providers, facilities and rules, and we run it.",
  },
];

export default function ForYourTeam() {
  return (
    <>
      <PageHero
        eyebrow="For practice managers and staff"
        title="We work with your team, not around it."
        lede="If the doctor has brought in Mint, here is what that means for the people who run the practice day to day: more hands, and you still decide."
      />
      <Container className="max-w-4xl py-16 sm:py-20">
        <dl className="divide-y divide-line border-y border-line">
          {points.map((p, i) => (
            <div key={p.title} className="grid gap-2 py-7 md:grid-cols-[1fr_1.4fr] md:gap-10">
              <dt className="flex gap-3 font-display text-2xl">
                <LeafBullet index={i} />
                {p.title}
              </dt>
              <dd className="text-lg leading-relaxed text-muted">{p.body}</dd>
            </div>
          ))}
        </dl>
      </Container>
      <CallToAction />
    </>
  );
}
