import type { Metadata } from "next";
import { Catalogue, MakerRow } from "@/components/Catalogue";
import { ContactBand } from "@/components/ContactBand";
import { PageHero } from "@/components/PageHero";
import { ROCK_MANUFACTURERS, ROCK_PRODUCTS } from "@/lib/catalog";

export const metadata: Metadata = { title: "Rock Enclosure Products" };

export default function RockProductsPage() {
  return (
    <>
      <PageHero
        kicker="Products"
        title="Rock enclosures"
        crumbs={[{ href: "/products", label: "Products" }]}
        lede="Natural-looking covers that hide backflow and other equipment."
      />
      <section className="band">
        <Catalogue noun="products" products={ROCK_PRODUCTS} />
        <h2 style={{ margin: "56px 0 16px", fontSize: "1.6rem" }}>Manufacturers we work with</h2>
        <MakerRow images={ROCK_MANUFACTURERS} />
      </section>
      <ContactBand />
    </>
  );
}
