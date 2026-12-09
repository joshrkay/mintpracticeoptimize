import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm font-semibold uppercase tracking-[0.14em] text-mint-deep in-data-dark:text-lime">
      {children}
    </p>
  );
}

const variants = {
  // The accent: one primary action per view.
  primary:
    "bg-lime text-forest hover:bg-forest hover:text-white in-data-dark:hover:bg-white in-data-dark:hover:text-forest",
  // On a lime band, where the accent is already the background.
  dark: "bg-forest text-white hover:bg-mint-deep",
  outline:
    "border border-ink/25 text-ink hover:border-ink hover:bg-white in-data-dark:border-white/35 in-data-dark:text-white in-data-dark:hover:bg-white/10",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-7 py-3.5 text-base font-semibold transition-all duration-300 hover:-translate-y-0.5 ${variants[variant]}`}
    >
      {children}
    </Link>
  );
}

/** The top of an inner page: one leaf, a plain headline and a line of context, on white. */
export function PageHero({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="bg-white pt-12 pb-10 text-center sm:pt-16 sm:pb-14">
      <Container>
        <Image
          src="/option-b/leaf-reconnect.webp"
          alt=""
          width={529}
          height={700}
          priority
          className="mx-auto mb-4 h-auto w-[64px] drop-shadow-[0_10px_14px_rgba(15,42,31,0.2)]"
        />
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mx-auto mt-3 max-w-4xl font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] tracking-tight text-balance">
          {title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{lede}</p>
      </Container>
    </header>
  );
}

export function CallToAction() {
  return (
    <section className="bg-white pt-[clamp(3.5rem,7vw,6rem)] pb-6">
      <Container>
        <div className="grid items-center gap-10 pt-10 md:grid-cols-[1fr_0.9fr]">
          <div>
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.1] tracking-tight text-balance">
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
  );
}
