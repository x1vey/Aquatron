import type { Metadata } from "next";
import { ContactBand } from "@/components/ContactBand";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { TESTIMONIALS } from "@/lib/catalog";

export const metadata: Metadata = { title: "Testimonials" };

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        kicker="About us"
        title="Testimonials"
        crumbs={[{ href: "/irrigation", label: "About us" }]}
        lede="What customers say about working with Aquatron."
      />
      <section className="band">
        <div className="quotes">
          {TESTIMONIALS.map((item) => (
            <blockquote className="quote" key={item.name}>
              <span className="stars" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, i) => (
                  <Icon key={i} name="star" size={16} />
                ))}
              </span>
              <p>“{item.quote}”</p>
              <footer>
                <span className="avatar" aria-hidden="true">
                  {item.name.split(" ").map((w) => w[0]).join("")}
                </span>
                {item.name}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
      <ContactBand />
    </>
  );
}
