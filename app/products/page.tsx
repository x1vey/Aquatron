import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { IRRIGATION_PRODUCTS, LIGHTING_PRODUCTS, ROCK_PRODUCTS } from "@/lib/catalog";

export const metadata: Metadata = { title: "Products" };

const groups = [
  { href: "/products/irrigation", title: "Irrigation", items: IRRIGATION_PRODUCTS, body: "Smart controllers, sprays, rotors, valves, drip and rain sensors." },
  { href: "/products/lighting", title: "Lighting", items: LIGHTING_PRODUCTS, body: "Path lights, uplights, transformers and LED bulbs." },
  { href: "/products/rock-enclosures", title: "Rock enclosures", items: ROCK_PRODUCTS, body: "Dekorra enclosures that hide equipment in your landscape." },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        kicker="Products"
        title="Products we install"
        lede="Pick a category to browse products and open each one's spec sheet."
      />
      <section className="band">
        <div className="cards-3">
          {groups.map((group) => (
            <Link className="card" key={group.href} href={group.href}>
              <div className="card-media" style={{ background: "var(--field)" }}>
                <img src={group.items[0]?.image} alt="" style={{ objectFit: "contain", padding: 24 }} loading="lazy" />
              </div>
              <h3>{group.title}</h3>
              <p>{group.body}</p>
              <span className="more">
                {group.items.length === 1 ? "View product" : `Browse ${group.items.length} products`}
                <Icon name="arrow" size={16} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
