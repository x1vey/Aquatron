import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Service techs" };

export default function ServiceTechsPage() {
  return (
    <>
      <PageHero
        kicker="Careers"
        title="Service technicians"
        crumbs={[{ href: "/careers", label: "Careers" }]}
        lede="Now hiring in Alpharetta, GA."
      >
        <Link className="btn btn-primary" href="/careers#apply">
          Apply now
        </Link>
        <Link className="btn btn-secondary" href="/careers">
          See all open roles
        </Link>
      </PageHero>
      <section className="band prose">
        <p>
          Our service technicians are fully trained to install, maintain and troubleshoot both Rain Bird and Hunter
          Hydrawise irrigation controllers. They work from fully stocked service vans and often return to the same
          customers year after year.
        </p>
      </section>
    </>
  );
}
