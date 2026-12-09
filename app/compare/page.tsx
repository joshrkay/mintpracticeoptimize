import type { Metadata } from "next";
import { LooseLeaf } from "@/components/mint";
import { CallToAction, Container, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Mint vs. AI Software, Consultants, Agencies and MSOs",
  description:
    "How Mint, which sets up and runs AI agents for your practice, compares with AI software you set up yourself, coaching programs, marketing agencies, consultants and MSOs.",
  alternates: { canonical: "/compare" },
};

const options = [
  {
    name: "Coaching program or mastermind",
    gives: "Training, a peer community and accountability.",
    work: "You and your staff.",
    covers: "Whatever you make time to implement.",
  },
  {
    name: "Marketing agency",
    gives: "A website, SEO, ads and reputation management.",
    work: "The agency, for marketing only.",
    covers: "New patient demand. What happens once they call is up to you.",
  },
  {
    name: "Practice consultant",
    gives: "An assessment and a set of recommendations.",
    work: "Usually you, after the report is delivered.",
    covers: "Mostly operations and finance.",
  },
  {
    name: "Patient communication software",
    gives: "Tools for texting, reminders and reviews.",
    work: "Your staff, who have to run the tool.",
    covers: "The features in the product.",
  },
  {
    name: "AI tools you set up yourself",
    gives: "A product that can answer calls, draft messages or track tasks.",
    work: "Your team, who have to set it up around your rules and keep it running.",
    covers: "What you have the time and tech know-how to configure.",
  },
  {
    name: "Management services organization",
    gives:
      "Back-office management, often with an ownership or long-term management stake.",
    work: "The MSO.",
    covers: "Broad, in exchange for control.",
  },
  {
    name: "Mint",
    gives: "AI agents, set up around your practice's rules and voice.",
    work: "Mint runs them and manages them personally. Your staff steps in when a patient needs a person.",
    covers:
      "Calls and messages, referrals, surgery cases and patient outreach, with a Desk built for anything else. Your practice stays yours.",
    mint: true,
  },
];

export default function Compare() {
  return (
    <>
      <PageHero
        eyebrow="How we compare"
        title="The kinds of help a practice can hire, side by side."
        lede="Each of these solves a real problem. The difference is who is left doing the work."
      />
      <Container className="py-16 sm:py-20">
        <ul className="space-y-4 md:hidden">
          {options.map((o) => (
            <li
              key={o.name}
              className={`rounded-3xl border border-line p-6 ${o.mint ? "bg-mint-soft" : "bg-white"}`}
            >
              <h2 className="flex items-start gap-3 font-display text-2xl">
                <LooseLeaf
                  className={`mt-1 w-4 shrink-0 ${o.mint ? "rotate-[20deg]" : "wilted rotate-[150deg]"}`}
                />
                {o.name}
              </h2>
              <dl className="mt-4 space-y-3">
                {(
                  [
                    ["What you get", o.gives],
                    ["Who does the work", o.work],
                    ["What it covers", o.covers],
                  ] as const
                ).map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-sm font-semibold tracking-wider text-muted uppercase">
                      {label}
                    </dt>
                    <dd className="mt-0.5 text-lg leading-relaxed">{value}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
        <div className="hidden overflow-x-auto rounded-3xl border border-line bg-white md:block">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line text-sm uppercase tracking-wider text-muted">
                <th scope="col" className="p-5 font-semibold">
                  Option
                </th>
                <th scope="col" className="p-5 font-semibold">
                  What you get
                </th>
                <th scope="col" className="p-5 font-semibold">
                  Who does the work
                </th>
                <th scope="col" className="p-5 font-semibold">
                  What it covers
                </th>
              </tr>
            </thead>
            <tbody>
              {options.map((o) => (
                <tr
                  key={o.name}
                  className={`border-b border-line align-top last:border-0 ${o.mint ? "bg-mint-soft" : ""}`}
                >
                  <th
                    scope="row"
                    className="p-5 font-display text-lg font-normal"
                  >
                    <span className="flex items-start gap-3">
                      <LooseLeaf
                        className={`mt-0.5 w-4 shrink-0 ${o.mint ? "rotate-[20deg]" : "wilted rotate-[150deg]"}`}
                      />
                      {o.name}
                    </span>
                  </th>
                  <td className="p-5 leading-relaxed text-muted">{o.gives}</td>
                  <td className="p-5 leading-relaxed text-muted">{o.work}</td>
                  <td className="p-5 leading-relaxed text-muted">{o.covers}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl">
              When something else is the better fit
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-muted">
              If you only need a new website, hire an agency. If you want to
              learn to run the changes yourself, a coaching program will teach
              you. If one tool is missing and your team has time to set it up, buy the tool.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl">
              When Mint is the better fit
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-muted">
              Mint fits when you have more work than people: calls wait, referrals
              sit and follow-ups slip, and the work is part of everyone&apos;s job
              so it ends up being no one&apos;s.
            </p>
          </div>
        </div>
      </Container>
      <CallToAction />
    </>
  );
}
