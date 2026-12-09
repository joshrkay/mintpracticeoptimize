import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { servicePages } from "@/lib/desks";

const page = servicePages.find((p) => p.slug === "reconnect")!;

export const metadata: Metadata = {
  title: page.name,
  description: page.description,
  alternates: { canonical: "/reconnect" },
};

export default function Page() {
  return <ServicePage page={page} />;
}
