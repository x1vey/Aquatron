import type { Metadata } from "next";
import { AreaFinder } from "@/components/AreaFinder";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Service Area" };

export default function ServiceAreaPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title="Service area"
        crumbs={[{ href: "/services", label: "Services" }]}
        lede="We serve homes and businesses across metro Atlanta. Type your city or ZIP code to check."
      />
      <section className="band">
        <AreaFinder />
      </section>
    </>
  );
}
