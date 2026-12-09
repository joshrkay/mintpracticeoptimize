import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ComingSoon } from "@/components/ServicePage";
import { ButtonLink, Container } from "@/components/ui";
import { desks, team } from "@/lib/desks";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  description: site.description,
  alternates: { canonical: "/" },
};

const reasons = [
  {
    title: "The hire\nyou can't find",
    body: "Experienced front desk, referral and surgery staff are hard to hire and harder to keep.",
  },
  {
    title: "The salary you\ndon't want to add",
    body: "Each of these roles needs a few hours a day. Rarely enough, on its own, to justify a full-time hire.",
  },
  {
    title: "The work between\neveryone's jobs",
    body: "Referrals, recalls, surgery paperwork: it's part of everyone's job, so it ends up being no one's.",
  },
];

const h2 =
  "font-display text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.1] tracking-tight text-balance";
const label = "text-[13px] font-semibold text-mint-deep";
const tagline = "font-display italic text-mint-deep";
const textLink = "font-semibold text-mint-deep hover:underline";

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@type": "WebSite",
          name: `${site.brand} ${site.descriptor}`,
          alternateName: site.brand,
          url: site.url,
          publisher: { "@id": `${site.url}/#organization` },
        }}
      />

      <header className="bg-white pt-9 pb-[4.5rem] text-center">
        <Container>
          <Image
            src="/option-b/three-leaves.webp"
            alt="Three mint leaves in a row"
            width={1500}
            height={640}
            priority
            sizes="(min-width: 640px) 560px, 90vw"
            className="mx-auto mb-1.5 h-auto w-[min(560px,90%)]"
          />
          <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05] tracking-tight text-balance">
            Your practice, in <em className="text-mint-deep">mint</em> condition.
          </h1>
          <p className="mx-auto mt-[18px] mb-[30px] max-w-[620px] text-[19px] leading-relaxed text-muted">
            You have more work than people. We set up and run AI agents that take it on. We shape your practice&apos;s
            voice so every message connects with your patients. All backed by more than 30 years inside medical
            practices.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact">Book a 20-minute call</ButtonLink>
            <ButtonLink href="#services" variant="outline">
              See what we run
            </ButtonLink>
          </div>
        </Container>
      </header>

      <section data-dark className="bg-forest py-[clamp(3.5rem,7vw,6rem)] text-white">
        <Container>
          <h2 className={`${h2} max-w-[820px]`}>Your team, stretched too thin.</h2>
          <p className="mt-3.5 font-display text-[clamp(1.2rem,2vw,1.45rem)] text-[#c9d8cf] italic">
            The work that needs a person, and there isn&apos;t one.
          </p>
          <div className="mt-11 grid gap-[clamp(1.25rem,4vw,3rem)] md:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="border-t border-white/20 pt-[18px]">
                <h3 className="mb-2 font-display text-2xl leading-tight whitespace-pre-line text-lime">{r.title}</h3>
                <p className="m-0 text-base leading-relaxed text-[#e4eee8]">{r.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-11 font-display text-[clamp(1.4rem,2.4vw,1.75rem)]">
            So calls wait, referrals sit and follow-ups slip. Put Mint on it.
          </p>
        </Container>
      </section>

      <section id="services" className="scroll-mt-20 bg-white py-[clamp(3.5rem,7vw,6.5rem)]">
        <Container>
          <h2 className={h2}>The work we run for you</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {desks.map((desk) => (
              <div key={desk.name} className="flex flex-col gap-3 rounded-[18px] border border-line bg-white p-7">
                <div className="flex items-center gap-3.5 max-[600px]:items-start">
                  <Image
                    src={desk.leaf}
                    alt=""
                    width={360}
                    height={170}
                    className="h-auto max-h-9 w-[60px] flex-none object-contain drop-shadow-[0_4px_5px_rgba(15,42,31,0.18)] max-[600px]:mt-1 max-[600px]:w-12"
                  />
                  <h3 className="font-display text-2xl leading-tight">
                    {desk.name} <ComingSoon />
                  </h3>
                </div>
                <div className="flex h-full flex-col gap-2.5">
                  <p className={tagline}>{desk.tagline}</p>
                  <p className="m-0 text-muted">{desk.summary}</p>
                  {desk.slug && (
                    <Link href={`/${desk.slug}`} className={`mt-auto pt-2 ${textLink}`}>
                      Learn more &rarr;
                    </Link>
                  )}
                </div>
              </div>
            ))}
            <div className="flex flex-col items-start justify-between gap-6 rounded-[18px] border-[1.5px] border-dashed border-[#b9d9c5] bg-paper p-7 md:col-span-2 md:flex-row md:items-center">
              <div className="flex-1">
                <div className="mb-1.5 flex items-center gap-3.5">
                  <svg viewBox="0 0 96 64" aria-hidden="true" className="h-9 w-[54px] flex-none">
                    <g transform="translate(96,0) rotate(90)">
                      <path
                        d="M32 4C14 20 8 40 10 58c2 16 12 28 22 30 10-2 20-14 22-30C56 40 50 20 32 4Z"
                        fill="none"
                        stroke="#17805C"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />
                      <path d="M32 14v80" stroke="#17805C" strokeWidth="2" strokeDasharray="4 4" />
                    </g>
                  </svg>
                  <h3 className="font-display text-2xl leading-tight">Your Desk</h3>
                </div>
                <p className={`${tagline} mb-1.5`}>Built around your practice.</p>
                <p className="m-0 text-muted">
                  Something else falling through the cracks? Tell us about it. If it&apos;s work an agent can handle,
                  we&apos;ll build a Desk for it.
                </p>
              </div>
              <ButtonLink href="/contact" variant="outline">
                Tell us what you need
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <section id="spend-check" className="scroll-mt-20 bg-white">
        <Container>
          <div className="mb-[clamp(3.5rem,7vw,6rem)] grid items-center gap-x-10 gap-y-3 rounded-[20px] bg-lime p-[clamp(1.5rem,4vw,2.5rem)] text-forest md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="m-0 text-[13px] font-semibold">Founding practice offer</p>
              <h3 className="my-1 font-display text-[1.9rem] leading-tight">Spend Check</h3>
              <p className="m-0 font-display italic">See what you&apos;re paying for twice.</p>
            </div>
            <p className="m-0 text-ink">
              The first 7 practices to sign on for any Mint service get a free Spend Check. We go through what you pay
              your vendors, flag where services overlap, and show you where Mint could take it on for less.
              <br />
              <Link href="/contact" className="mt-3.5 inline-block font-semibold text-forest hover:underline">
                Claim a founding spot &rarr;
              </Link>
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-[clamp(3.5rem,7vw,6.5rem)]">
        <Container>
          <div className="grid items-start gap-x-10 gap-y-5 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className={`m-0 ${label}`}>Add-on</p>
              <h2 className={h2}>Playbook</h2>
              <p className={`${tagline} mt-2`}>A clear plan, and hands to carry it out.</p>
            </div>
            <div>
              <p className="max-w-[640px] text-[19px] leading-relaxed text-muted">
                When you want help beyond a single service, we look at how your practice runs, map out a plan and do
                the work with you. We also look for equipment and services that could add new revenue.
              </p>
              <Link href="/contact" className={`mt-4 inline-block ${textLink}`}>
                Ask about Playbook &rarr;
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section id="team" className="scroll-mt-20 bg-white py-[clamp(3.5rem,7vw,6.5rem)]">
        <Container>
          <h2 className={h2}>Who&apos;s behind Mint</h2>
          <p className="mt-4 max-w-[640px] text-[19px] leading-relaxed text-muted">
            Real practice experience, with the technology to match.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {team.map((member) => (
              <div key={member.name} className="flex flex-col gap-3 rounded-[18px] border border-line bg-white p-7">
                <h3 className="font-display text-2xl leading-tight">{member.name}</h3>
                <p className={`m-0 ${label}`}>{member.role}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-[clamp(2.5rem,5vw,4.5rem)]">
        <Container>
          <h2 className={h2}>Your practice stays yours.</h2>
          <p className="mt-4 max-w-[640px] text-[19px] leading-relaxed text-muted">
            You keep control of your team, your patients and your decisions.
          </p>
          <p className="mt-5">
            <Link href="/for-your-team" className={textLink}>
              What this means for your manager and staff &rarr;
            </Link>
          </p>
        </Container>
      </section>

      <section className="bg-white pb-6 pt-[clamp(3.5rem,7vw,6rem)]">
        <Container>
          <div className="grid items-center gap-10 pt-10 md:grid-cols-[1fr_0.9fr]">
            <div>
              <h2 className={h2}>
                See what your practice could <em className="text-mint-deep">grow</em> into.
              </h2>
              <p className="mt-4 mb-7 text-[19px] leading-relaxed text-muted">
                Tell us where your team is stretched thin. In 20 minutes, you&apos;ll know what Mint could take off
                their plate.
              </p>
              <ButtonLink href="/contact">Book a 20-minute call</ButtonLink>
            </div>
            <Image
              src="/option-b/plant.webp"
              alt="A mint plant seen from above"
              width={1200}
              height={1095}
              sizes="(min-width: 768px) 420px, 340px"
              className="mx-auto h-auto w-full max-w-[340px] drop-shadow-[0_14px_18px_rgba(15,42,31,0.22)] md:max-w-[420px]"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
