import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { ButtonLink, Container } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Spend Check",
  description:
    "Spend Check, Mint's founding practice offer: we review what your practice pays its vendors, flag overlapping services and show you what to keep, drop or do better.",
  alternates: { canonical: "/spend-check" },
};

const steps = [
  {
    title: "Send us what you pay.",
    body: "Pull 12 months of expenses by vendor from your accounting software, or send your last 3 months of vendor bills. A short form covers anything you pay once a year.",
  },
  {
    title: "Tell us what each vendor does.",
    body: "We have a short call with whoever manages your vendors. If we need to see what a plan includes, you share a screenshot or walk us through it.",
  },
  {
    title: "See what we found.",
    body: "We walk you through every finding: where services overlap, what you pay for and don't use and what you could change.",
  },
];

const youGet = [
  {
    title: "A summary of what we found.",
    body: "Each overlapping or unused service, its current cost and your options, with estimated savings where we can calculate them.",
  },
  {
    title: "Your vendor list.",
    body: "Every vendor we reviewed, what it does, what it costs and, where available, when it renews.",
  },
];

const review = [
  "Phone service and on-hold messaging",
  "Answering services",
  "Appointment reminders and texting",
  "Reviews and reputation",
  "Marketing, website and email tools",
  "EHR add-ons",
  "IT and software",
  "Other recurring services",
];

const h2 = "font-display text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.1] tracking-tight text-balance";
const body = "mb-[18px] text-lg leading-relaxed text-muted";

function Col({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`mx-auto w-full max-w-[760px] px-5 sm:px-8 ${className}`}>{children}</section>;
}

export default function SpendCheckPage() {
  return (
    <>
      <JsonLd
        data={{
          "@type": "Service",
          name: "Mint Spend Check",
          description: metadata.description,
          url: `${site.url}/spend-check`,
          provider: { "@id": `${site.url}/#organization` },
          areaServed: { "@type": "State", name: site.region },
        }}
      />
      <header className="bg-white pt-12 pb-9 text-center">
        <Container>
          <Image
            src="/option-b/leaf-spend-check.webp"
            alt=""
            width={230}
            height={338}
            priority
            className="mx-auto mb-[18px] h-auto w-[88px] drop-shadow-[0_10px_14px_rgba(15,42,31,0.2)]"
          />
          <p className="mb-2.5 text-[15px] font-semibold">
            Spend Check{" "}
            <span className="ml-2 inline-block whitespace-nowrap rounded-full border border-[#bfe35a] bg-lime px-2.5 py-[3px] align-middle font-sans text-xs font-semibold tracking-[0.04em] text-forest">
              Founding practice offer
            </span>
          </p>
          <p className="mb-3.5 font-display text-xl text-mint-deep italic">See what you&apos;re paying for twice.</p>
          <h1 className="mx-auto max-w-4xl font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] tracking-tight text-balance">
            Find the bills that do the same job.
          </h1>
        </Container>
      </header>

      <div className="bg-white pb-6">
        <Col className="pt-4">
          <p className="mb-[18px] font-display text-[clamp(1.3rem,2.2vw,1.55rem)] leading-[1.45] text-ink">
            An on-hold message service your phone system already includes. A reminder tool alongside your EHR&apos;s
            built-in texting. A software seat for someone who left two years ago.
          </p>
          <p className={body}>
            Vendors get added one at a time, as your practice grows. Nobody has time to line them all up and see what
            overlaps. Spend Check does it for you, then shows you what to keep, what to drop and what could work better.
          </p>
        </Col>

        <Col className="pt-[clamp(3.5rem,7vw,6.5rem)]">
          <h2 className={h2}>How it works</h2>
          <p className="mt-2.5 mb-0 text-lg text-muted italic">No account access needed.</p>
          <ol className="mt-7 list-none p-0 [counter-reset:h]">
            {steps.map((step) => (
              <li
                key={step.title}
                className="relative border-t border-line py-[22px] pl-16 [counter-increment:h] before:absolute before:top-5 before:left-0 before:grid before:size-[42px] before:place-items-center before:rounded-full before:bg-forest before:font-display before:text-xl before:text-white before:content-[counter(h)]"
              >
                <strong className="text-lg text-ink">{step.title}</strong>
                <p className="mt-1.5 mb-0 text-lg leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </Col>

        <Col className="pt-[clamp(3.5rem,7vw,6.5rem)]">
          <h2 className={h2}>What you get</h2>
          <ul className="mt-5 list-none p-0">
            {youGet.map((item) => (
              <li
                key={item.title}
                className="relative border-t border-line py-4 pl-[34px] text-lg leading-relaxed text-muted before:absolute before:top-[22px] before:left-0 before:size-3.5 before:rounded-[50%_0_50%_0] before:bg-mint-deep before:content-['']"
              >
                <strong className="text-ink">{item.title}</strong> {item.body}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-lg text-muted italic">
            No overlap? You&apos;ll still know where your money goes and when each contract renews.
          </p>
        </Col>

        <Col className="pt-[clamp(3rem,6vw,5rem)]">
          <h2 className={h2}>What we review</h2>
          <ul className="mt-5 flex list-none flex-wrap gap-2.5 p-0">
            {review.map((item) => (
              <li key={item} className="rounded-full border border-[#cfe6d7] bg-paper px-3.5 py-[7px] text-[15px] text-forest">
                {item}
              </li>
            ))}
          </ul>
        </Col>

        <Col className="pt-[clamp(3.5rem,7vw,6.5rem)]">
          <div data-dark className="rounded-[20px] bg-forest p-[clamp(1.6rem,4vw,2.5rem)] text-white">
            <h3 className="mb-2 font-display text-[1.65rem] leading-tight text-white">You decide what changes.</h3>
            <p className="m-0 text-lg leading-relaxed text-[#c9d8cf]">
              Some fixes you can make yourself, like turning on a feature you already pay for. Where Mint could do the
              job better, often for less, we&apos;ll show you how. Nothing changes until you say so.
            </p>
          </div>
        </Col>
      </div>

      <section className="bg-white py-[clamp(3.5rem,7vw,6rem)] text-center">
        <Container>
          <div className="mx-auto max-w-[1040px] rounded-3xl bg-lime px-[clamp(1.5rem,4vw,3.5rem)] py-[clamp(2.25rem,5vw,4rem)] text-ink">
            <p className="m-0 text-[13px] font-semibold text-forest">Founding practice offer</p>
            <h2 className={`mt-2 ${h2}`}>What are you paying for twice?</h2>
            <p className="mx-auto mt-3.5 mb-7 max-w-[560px] text-xl leading-relaxed">
              The first 7 practices to sign on for any Mint service get Spend Check free. After that, Spend Check is a
              flat fee, credited toward any Mint service you start within 60 days.
            </p>
            <div className="flex justify-center">
              <ButtonLink href="/contact" variant="dark">
                Ask about a founding spot
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
