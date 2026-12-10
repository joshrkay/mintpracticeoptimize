import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import { ButtonLink, Container } from "@/components/ui";
import type { ServicePageContent } from "@/lib/desks";
import { site } from "@/lib/site";

export function ComingSoon({ children = "Coming soon", offer = false }: { children?: React.ReactNode; offer?: boolean }) {
  return (
    <span
      className={`ml-2 inline-block whitespace-nowrap rounded-full border px-2.5 py-[3px] align-middle font-sans text-xs font-semibold tracking-[0.04em] text-forest ${
        offer ? "border-[#bfe35a] bg-lime" : "border-[#cfe6d7] bg-[#e6f3ea]"
      }`}
    >
      {children}
    </span>
  );
}

function Col({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`mx-auto w-full max-w-[760px] px-5 sm:px-8 ${className}`}>{children}</section>;
}

const body = "mb-[18px] text-lg leading-relaxed text-muted";

/** A service page: one leaf, a plain headline, how it works, then a way to take the next step. */
export function ServicePage({ page }: { page: ServicePageContent }) {
  const url = `${site.url}/${page.slug}`;
  const calloutBlock = (
    <Col className="pt-[clamp(3.5rem,7vw,6.5rem)]">
      <div data-dark className="rounded-[20px] bg-forest p-[clamp(1.6rem,4vw,2.5rem)] text-white">
        <h3 className="mb-2 font-display text-[1.65rem] leading-tight text-white">{page.callout.title}</h3>
        <p className="m-0 text-lg leading-relaxed text-[#c9d8cf]">
          {page.callout.lead && <strong className="text-white">{page.callout.lead} </strong>}
          {page.callout.body}
        </p>
      </div>
      {page.closingNote && <p className="mt-5 text-lg text-muted italic">{page.closingNote}</p>}
    </Col>
  );
  return (
    <>
      <JsonLd
        data={{
          "@type": "Service",
          name: `${site.brand} ${page.name}`,
          description: page.description,
          url,
          provider: { "@id": `${site.url}/#organization` },
          areaServed: { "@type": "State", name: site.region },
        }}
      />
      <header className="bg-white pt-12 pb-9 text-center">
        <Container>
          <Image
            src={page.leaf}
            alt=""
            width={400}
            height={700}
            priority
            className="mx-auto mb-[18px] h-auto w-[88px] drop-shadow-[0_10px_14px_rgba(15,42,31,0.2)]"
          />
          <p className="mb-2.5 text-[15px] font-semibold">
            {page.name}{" "}
            {page.badge ? <ComingSoon offer>{page.badge}</ComingSoon> : <ComingSoon />}
          </p>
          <p className="mb-3.5 font-display text-xl text-mint-deep italic">{page.tagline}</p>
          <h1 className="mx-auto max-w-4xl font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] tracking-tight text-balance">
            {page.title}
          </h1>
        </Container>
      </header>

      <div className="bg-white pb-6">
        <Col className="pt-4">
          <p className="mb-[18px] font-display text-[clamp(1.3rem,2.2vw,1.55rem)] leading-[1.45] text-ink">
            {page.opener}
          </p>
          <p className={body}>{page.intro}</p>
          {page.heroCta && (
            <div className="mt-2">
              <ButtonLink href="/contact">{page.heroCta.label}</ButtonLink>
            </div>
          )}
        </Col>

        <Col className="pt-[clamp(3.5rem,7vw,6.5rem)]">
          <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.1] tracking-tight text-balance">
            How it works
          </h2>
          {page.howNote && <p className="mt-2.5 mb-0 text-lg text-muted italic">{page.howNote}</p>}
          <ol className="mt-7 list-none p-0 [counter-reset:h]">
            {page.steps.map((step) => (
              <li
                key={step.title}
                className="relative border-t border-line py-[22px] pl-16 [counter-increment:h] before:absolute before:top-5 before:left-0 before:grid before:size-[42px] before:place-items-center before:rounded-full before:bg-forest before:font-display before:text-xl before:text-white before:content-[counter(h)]"
              >
                <strong className="text-lg text-ink">{step.title}</strong>
                <p className="mt-1.5 mb-0 text-lg leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
          {page.afterSteps && <p className={`mt-5 ${body}`}>{page.afterSteps}</p>}
        </Col>

        {!page.calloutLast && calloutBlock}

        {page.campaigns && (
          <Col className="pt-[clamp(3.5rem,7vw,6.5rem)]">
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.1] tracking-tight text-balance">
              {page.campaigns.title}
            </h2>
            <ul className="mt-5 list-none p-0">
              {page.campaigns.items.map((item) => (
                <li
                  key={item.title}
                  className="relative border-t border-line py-4 pl-[34px] text-lg leading-relaxed text-muted before:absolute before:top-[22px] before:left-0 before:size-3.5 before:rounded-[50%_0_50%_0] before:bg-mint-deep before:content-['']"
                >
                  <strong className="text-ink">{item.title}</strong> {item.body}
                </li>
              ))}
            </ul>
            {page.campaigns.note && <p className="mt-4 mb-0 text-lg text-muted italic">{page.campaigns.note}</p>}
          </Col>
        )}

        {page.chips && (
          <Col className="pt-[clamp(2.5rem,5vw,4rem)]">
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.1] tracking-tight text-balance">
              {page.chips.title}
            </h2>
            <ul className="mt-5 flex list-none flex-wrap gap-2.5 p-0">
              {page.chips.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-[#cfe6d7] bg-paper px-3.5 py-[7px] text-[15px] text-forest"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Col>
        )}

        {page.calloutLast && calloutBlock}

        {page.addons?.map((addon) => (
          <Col key={addon.title} className="pt-6">
            <div className="rounded-[18px] border border-line bg-paper p-7">
              <p className="mb-1.5 text-[13px] font-semibold text-mint-deep">{addon.label}</p>
              <h3 className="font-display text-2xl leading-tight">{addon.title}</h3>
              <p className="mt-2.5 text-lg leading-relaxed text-muted">{addon.body}</p>
            </div>
          </Col>
        ))}

        {page.pricing && (
          <Col className="pt-[clamp(3.5rem,7vw,6.5rem)]">
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.1] tracking-tight text-balance">
              {page.pricing.title}
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-muted">{page.pricing.body}</p>
            <div className="mt-5">
              <ButtonLink href="/contact" variant="outline">
                {page.pricing.cta}
              </ButtonLink>
            </div>
          </Col>
        )}
      </div>

      <section className="bg-white py-[clamp(3.5rem,7vw,6rem)] text-center">
        <Container>
          <div
            className={
              page.cta.label
                ? "mx-auto max-w-[1040px] rounded-3xl bg-lime px-[clamp(1.5rem,4vw,3.5rem)] py-[clamp(2.25rem,5vw,4rem)]"
                : undefined
            }
          >
            {page.cta.label && <p className="m-0 mb-2 text-[13px] font-semibold text-forest">{page.cta.label}</p>}
            <h2 className="mx-auto max-w-3xl font-display text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.1] tracking-tight text-balance">
              {page.cta.title}
            </h2>
            <p
              className={`mx-auto mt-3.5 mb-7 max-w-[560px] text-xl leading-relaxed ${page.cta.label ? "text-ink" : "text-muted"}`}
            >
              {page.cta.body}
            </p>
            {page.cta.small && (
              <p className="mx-auto -mt-2 mb-6 max-w-[560px] text-[15px] text-muted italic">{page.cta.small}</p>
            )}
            <div className="flex justify-center">
              <ButtonLink href="/contact" variant={page.cta.label ? "outline" : "primary"}>
                {page.cta.button}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
