import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Playbook, SpendCheck } from "@/components/Offers";
import { ComingSoon } from "@/components/ServicePage";
import { ButtonLink, CallToAction, Container, PageHero } from "@/components/ui";
import { desks } from "@/lib/desks";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI Agents for Medical Practices",
  description:
    "Mint sets up and runs AI agents for medical practices: Patient Desk, Referral Desk, Surgery Desk and Reconnect, plus a Desk built around your practice.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <JsonLd
        data={{
          "@type": "OfferCatalog",
          name: "Mint services",
          itemListElement: desks.map((desk) => ({
            "@type": "Service",
            name: desk.name,
            description: desk.summary,
            provider: { "@id": `${site.url}/#organization` },
            areaServed: { "@type": "State", name: site.region },
            ...(desk.slug ? { url: `${site.url}/${desk.slug}` } : {}),
          })),
        }}
      />
      <PageHero
        eyebrow="Services"
        title="The work we run for you."
        lede="You have more work than people. We set up and run AI agents that take it on, in your practice's voice, with your staff in charge. Each one is a Desk."
      />
      <section className="bg-white pb-[clamp(3.5rem,7vw,6rem)]">
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            {desks.map((desk) => (
              <div key={desk.name} className="flex flex-col gap-3 rounded-[18px] border border-line bg-white p-7">
                <div className="flex items-center gap-3.5">
                  <Image
                    src={desk.leaf}
                    alt=""
                    width={360}
                    height={170}
                    className="h-auto max-h-9 w-[60px] flex-none object-contain drop-shadow-[0_4px_5px_rgba(15,42,31,0.18)]"
                  />
                  <h2 className="font-display text-2xl leading-tight">
                    {desk.name} <ComingSoon />
                  </h2>
                </div>
                <p className="font-display text-mint-deep italic">{desk.tagline}</p>
                <p className="m-0 text-muted">{desk.summary}</p>
                {desk.slug && (
                  <Link href={`/${desk.slug}`} className="mt-auto pt-2 font-semibold text-mint-deep hover:underline">
                    Learn more &rarr;
                  </Link>
                )}
              </div>
            ))}
            <div className="flex flex-col items-start justify-between gap-6 rounded-[18px] border-[1.5px] border-dashed border-[#b9d9c5] bg-paper p-7 md:col-span-2 md:flex-row md:items-center">
              <div className="flex-1">
                <h2 className="font-display text-2xl leading-tight">Your Desk</h2>
                <p className="mt-1.5 mb-1.5 font-display text-mint-deep italic">Built around your practice.</p>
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
      <SpendCheck />
      <Playbook />
      <CallToAction />
    </>
  );
}
