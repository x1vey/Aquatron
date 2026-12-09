import type { Metadata } from "next";
import { Catalogue, MakerRow } from "@/components/Catalogue";
import { ContactBand } from "@/components/ContactBand";
import { PageHero } from "@/components/PageHero";
import { IRRIGATION_MANUFACTURERS, IRRIGATION_PRODUCTS } from "@/lib/catalog";

export const metadata: Metadata = { title: "Irrigation" };

export default function IrrigationProductsPage() {
  return (
    <>
      <PageHero
        kicker="Products"
        title="Irrigation products"
        crumbs={[{ href: "/products", label: "Products" }]}
        lede="Controllers, sprays, rotors, valves and drip we install and service."
      />
      <section className="band">
        <Catalogue noun="irrigation products" products={IRRIGATION_PRODUCTS} />
        <h2 style={{ margin: "56px 0 16px", fontSize: "1.6rem" }}>Manufacturers we work with</h2>
        <MakerRow images={IRRIGATION_MANUFACTURERS} />
      </section>
      <ContactBand />
    </>
  );
}
