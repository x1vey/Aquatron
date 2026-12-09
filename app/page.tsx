import Link from "next/link";
import { Icon } from "@/components/Icon";
import { CountUp } from "@/components/Motion";
import { ADDRESS_LINES, ASSOCIATIONS, PHONE_DISPLAY, PHONE_TEL, PHOTOS } from "@/lib/company";
import { LIGHTING_GALLERY, TESTIMONIALS } from "@/lib/catalog";

const SERVICES = [
  {
    href: "/services/irrigation",
    icon: "drop" as const,
    title: "Irrigation",
    body: "New sprinkler systems, smart controllers, repairs and yearly maintenance plans.",
  },
  {
    href: "/services/landscape-lighting",
    icon: "bulb" as const,
    title: "Landscape lighting",
    body: "Low-voltage LED lighting for paths, driveways, trees and the front of your home.",
  },
  {
    href: "/services/drainage",
    icon: "drain" as const,
    title: "Drainage",
    body: "French drains, downspout piping and drain boxes that move water away from your foundation.",
  },
  {
    href: "/services/winterization",
    icon: "snow" as const,
    title: "Winterization",
    body: "A professional shut-down that protects heads and valves from freeze damage.",
  },
];

const STEPS = [
  { title: "Call or send a request", body: "A real person answers and books a time that suits you." },
  { title: "We visit your property", body: "A technician walks the site and listens to what you need." },
  { title: "You get a clear estimate", body: "A design built for your landscape, with a detailed price." },
  { title: "We install and show you how", body: "Minimal disruption, then a walkthrough of your new system." },
];

export default function HomePage() {
  return (
    <>
      <section className="hero on-night">
        <div className="hero-media">
          <img src={PHOTOS.lighting} alt="" fetchPriority="high" />
        </div>
        <div className="hero-copy">
          <p className="kicker">Metro Atlanta · family owned since 1985</p>
          <h1>Atlanta&apos;s most trusted <span className="accent">irrigation</span> company.</h1>
          <p className="lede">
            Sprinkler installation, repair and maintenance, plus landscape lighting and drainage, for homes and
            businesses across metro Atlanta.
          </p>
          <div className="actions">
            <Link className="btn btn-light" href="/contact">
              Get an estimate
              <Icon name="arrow" size={16} />
            </Link>
            <a className="btn btn-ghost" href={`tel:${PHONE_TEL}`}>
              <Icon name="phone" size={16} />
              Call {PHONE_DISPLAY}
            </a>
          </div>
          <ul className="trust" aria-label="Aquatron at a glance">
            <li><CountUp value="1985" /><span>Serving Atlanta</span></li>
            <li><CountUp value="20,000+" /><span>Systems installed</span></li>
            <li><CountUp value="50,000+" /><span>Service calls</span></li>
            <li><CountUp value="1 year" /><span>Guarantee on parts and work</span></li>
          </ul>
        </div>
      </section>

      <section className="band" aria-labelledby="services-title">
        <div className="band-head">
          <div>
            <p className="kicker">What we do</p>
            <h2 id="services-title">Everything your yard needs, from one team</h2>
          </div>
          <Link className="text-link" href="/services">
            All services
            <Icon name="arrow" size={16} />
          </Link>
        </div>
        <div className="cards-4">
          {SERVICES.map((s) => (
            <Link className="card" key={s.href} href={s.href}>
              <span className="card-icon">
                <Icon name={s.icon} size={22} />
              </span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <span className="more">
                Learn more
                <Icon name="arrow" size={16} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="surface">
        <div className="band split">
          <div>
            <p className="kicker">Repair and maintenance</p>
            <h2>Fast, accurate repairs, done right the first time</h2>
            <p>
              Our technicians arrive in fully stocked vans, so most small and large repairs are finished in a
              single visit.
            </p>
            <ul className="checks">
              <li><Icon name="check" size={18} />1-year guarantee on workmanship and parts</li>
              <li><Icon name="check" size={18} />Trained on Rain Bird and Hunter Hydrawise controllers</li>
              <li><Icon name="check" size={18} />Yearly maintenance plans, so there are no surprise repairs</li>
            </ul>
            <div className="actions">
              <Link className="btn btn-dark" href="/contact">
                Book a repair
                <Icon name="arrow" size={16} />
              </Link>
              <Link className="btn btn-secondary" href="/services/irrigation">
                About irrigation service
              </Link>
            </div>
          </div>
          <div className="frame">
            <img src={PHOTOS.van} alt="An Aquatron Irrigation service van" loading="lazy" />
            <div className="frame-badge">
              <b>1 yr</b>
              <span>Guarantee on
                <br />
                parts and work</span>
            </div>
          </div>
        </div>
      </section>

      <section className="band split reverse">
        <div>
          <p className="kicker">Landscape lighting</p>
          <h2>Light up the paths, trees and front of your home</h2>
          <p>
            We design, install and maintain low-voltage LED lighting that highlights your home&apos;s architecture,
            warms up driveways and walkways, and makes them safer at night.
          </p>
          <div className="actions">
            <Link className="btn btn-secondary" href="/services/landscape-lighting">
              About landscape lighting
            </Link>
            <Link className="text-link" href="/photo-gallery/lighting">
              See lighting photos
              <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
        <div className="frame">
          <img src={LIGHTING_GALLERY[22] ?? PHOTOS.lighting} alt="A home lit with Aquatron landscape lighting" loading="lazy" />
        </div>
      </section>

      <section className="dark-band" aria-labelledby="steps-title">
      <div className="band">
        <div className="band-head">
          <div>
            <p className="kicker">How it works</p>
            <h2 id="steps-title">From first call to finished system</h2>
          </div>
        </div>
        <ol className="steps">
          {STEPS.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
      </section>

      <section className="band" aria-labelledby="reviews-title">
        <div className="band-head">
          <div>
            <p className="kicker">Reviews</p>
            <h2 id="reviews-title">What our customers say</h2>
          </div>
          <Link className="text-link" href="/irrigation/testimonials">
            All testimonials
            <Icon name="arrow" size={16} />
          </Link>
        </div>
        <div className="quotes">
          {TESTIMONIALS.slice(0, 3).map((item) => (
            <blockquote className="quote" key={item.name}>
              <span className="stars" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, i) => (
                  <Icon key={i} name="star" size={16} />
                ))}
              </span>
              <p>&ldquo;{item.quote}&rdquo;</p>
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

      <section className="band band-tight" aria-label="Associations and certifications">
        <p className="kicker">Members and certified partners</p>
        <div className="marquee" style={{ marginTop: 16 }}>
          <div className="marquee-track">
            {[...ASSOCIATIONS, ...ASSOCIATIONS].map((logo, i) => (
              <img
                key={`${logo.src}-${i}`}
                src={logo.src}
                alt={i < ASSOCIATIONS.length ? logo.alt : ""}
                aria-hidden={i >= ASSOCIATIONS.length || undefined}
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="close">
        <div className="close-inner">
          <div>
            <p className="kicker">Ready when you are</p>
            <h2>Need a quote or a repair? Our team is here to help.</h2>
            <p>Send a request online or give us a call. A real person always answers.</p>
            <div className="actions">
              <Link className="btn btn-light" href="/contact">
                Get an estimate
                <Icon name="arrow" size={16} />
              </Link>
            </div>
          </div>
          <div>
            <a className="phone" href={`tel:${PHONE_TEL}`}>
              {PHONE_DISPLAY}
            </a>
            <p>
              {ADDRESS_LINES[0]}
              <br />
              {ADDRESS_LINES[1]}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
