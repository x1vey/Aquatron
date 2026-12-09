import type { Metadata } from "next";
import Link from "next/link";
import { ContactBand } from "@/components/ContactBand";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/company";

export const metadata: Metadata = { title: "Irrigation Service" };

const services = [
  {
    href: "/services/irrigation",
    icon: "drop" as const,
    title: "Irrigation",
    body: "High-quality, low-maintenance underground irrigation that keeps lawns, gardens and flowerbeds healthy.",
  },
  {
    href: "/services/landscape-lighting",
    icon: "bulb" as const,
    title: "Landscape lighting",
    body: "Elegant, low-voltage lighting designed and installed to enhance and illuminate your outdoor spaces.",
  },
  {
    href: "/services/drainage",
    icon: "drain" as const,
    title: "Drainage",
    body: "Drainage systems that divert ponding water away from your property and help avoid costly damage.",
  },
  {
    href: "/services/winterization",
    icon: "snow" as const,
    title: "Winterization",
    body: "Professional shut-down that protects your system's heads and valves from freeze damage.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title="Irrigation, lighting and drainage services"
        lede="Commercial and residential installation and service across metro Atlanta since 1985. We install with trenchers, vibratory plows and hand digging, and our maintenance team can service any system, old or new."
      />
      <section className="band">
        <div className="cards-4">
          {services.map((service) => (
            <Link className="card" key={service.href} href={service.href}>
              <span className="card-icon">
                <Icon name={service.icon} size={22} />
              </span>
              <h3>{service.title}</h3>
              <p>{service.body}</p>
              <span className="more">
                Learn more
                <Icon name="arrow" size={16} />
              </span>
            </Link>
          ))}
        </div>
        <div className="callout" style={{ marginTop: 24 }}>
          <span className="callout-msg">
            <span className="lamp ok" aria-hidden="true" />
            Not sure if we cover your area?
          </span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <Link className="btn btn-secondary btn-sm" href="/services/service-area">
              Check your ZIP code
            </Link>
            <a className="btn btn-secondary btn-sm" href={`tel:${PHONE_TEL}`}>
              <Icon name="phone" size={16} />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
        <p className="hint" style={{ marginTop: 16 }}>
          Our service technicians are fully trained to install, maintain and troubleshoot both Rain Bird and Hunter
          Hydrawise irrigation controllers.
        </p>
      </section>
      <ContactBand />
    </>
  );
}
