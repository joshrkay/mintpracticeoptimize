import Link from "next/link";
import { Container } from "@/components/ui";

const h2 = "font-display text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.1] tracking-tight text-balance";
const label = "text-[13px] font-semibold text-mint-deep";
const tagline = "font-display italic text-mint-deep";
const textLink = "font-semibold text-mint-deep hover:underline";

/** The founding-practice offer. */
export function SpendCheck() {
  return (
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
            your vendors, flag where services overlap and show you where Mint could do the job better,
            often for less.
            <br />
            <Link href="/spend-check" className="mt-3.5 mr-6 inline-block font-semibold text-forest hover:underline">
              Learn more &rarr;
            </Link>
            <Link href="/contact" className="mt-3.5 inline-block font-semibold text-forest hover:underline">
              Ask about a founding spot &rarr;
            </Link>
          </p>
        </div>
      </Container>
    </section>
  );
}

/** The add-on for help beyond a single service. */
export function Playbook() {
  return (
    <section id="playbook" className="scroll-mt-20 bg-paper py-[clamp(3.5rem,7vw,6.5rem)]">
      <Container>
        <div className="grid items-start gap-x-10 gap-y-5 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className={`m-0 ${label}`}>Add-on</p>
            <h2 className={h2}>Playbook</h2>
            <p className={`${tagline} mt-2`}>A clear plan, and hands to carry it out.</p>
          </div>
          <div>
            <p className="max-w-[640px] text-[19px] leading-relaxed text-muted">
              When you want help beyond a single service, we look at how your practice runs, map out a plan and do the
              work with you. We also look for equipment and services that could add new revenue.
            </p>
            <Link href="/contact" className={`mt-4 inline-block ${textLink}`}>
              Ask about Playbook &rarr;
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
