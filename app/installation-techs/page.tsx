import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Installation techs" };

export default function InstallationTechsPage() {
  return (
    <>
      <PageHero
        kicker="Careers"
        title="Installation technicians"
        crumbs={[{ href: "/careers", label: "Careers" }]}
        lede="Now hiring in Alpharetta, GA."
      >
        <Link className="btn btn-primary" href="/careers#apply">
          Apply now
        </Link>
        <Link className="btn btn-secondary" href="/careers#foreman">
          See the installation foreman role
        </Link>
      </PageHero>
      <section className="band prose">
        <p>
          Our installation crews put in new irrigation, drainage and landscape lighting using trenchers, vibratory
          plows and hand digging. See the installation foreman listing for the full list of duties and requirements.
        </p>
      </section>
    </>
  );
}
