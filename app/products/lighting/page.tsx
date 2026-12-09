import type { Metadata } from "next";
import { Catalogue } from "@/components/Catalogue";
import { ContactBand } from "@/components/ContactBand";
import { PageHero } from "@/components/PageHero";
import { LIGHTING_PRODUCTS } from "@/lib/catalog";

export const metadata: Metadata = { title: "Lighting Products" };

export default function LightingProductsPage() {
  return (
    <>
      <PageHero
        kicker="Products"
        title="Lighting products"
        crumbs={[{ href: "/products", label: "Products" }]}
        lede="Fixtures, transformers and bulbs we use in our lighting designs."
      />
      <section className="band">
        <Catalogue noun="lighting products" products={LIGHTING_PRODUCTS} />
      </section>
      <ContactBand />
    </>
  );
}
