import type { Metadata } from "next";
import { ContactBand } from "@/components/ContactBand";
import { PageHero } from "@/components/PageHero";
import { COMPANY_BLURB, PHOTOS } from "@/lib/company";

export const metadata: Metadata = { title: "Meet Our Team" };

export default function TeamPage() {
  return (
    <>
      <PageHero
        kicker="About us"
        title="Meet our team"
        crumbs={[{ href: "/irrigation", label: "About us" }]}
      />
      <section className="band">
        <div className="split">
          <div className="frame tall">
            <img src={PHOTOS.craig} alt="Craig" />
          </div>
          <div className="prose">
            <h2>Craig</h2>
            <p className="kicker" style={{ marginTop: 4 }}>Owner</p>
            <p>{COMPANY_BLURB}</p>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
