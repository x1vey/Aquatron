import type { Metadata } from "next";
import Link from "next/link";
import { EstimateAside } from "@/components/EstimateAside";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { ASSOCIATIONS } from "@/lib/company";

export const metadata: Metadata = { title: "About Aquatron Irrigation" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About us"
        title="About Aquatron Irrigation"
        lede="A family-owned company serving the irrigation and outdoor lighting needs of Atlantans since 1985."
      />
      <div className="band layout-aside">
        <article className="prose">
      <p>
        Aquatron Irrigation is a family-owned company that has been serving the irrigation and outdoor lighting needs of Atlantans since 1985. We began with the goal of becoming Atlanta’s most trusted and complete irrigation company, and over the past 39 years, we have never lost sight of that goal. We are dedicated professionals who take pride in our work and are committed to complete customer satisfaction with every residential and commercial project we undertake.
      </p>
      <h2>The Personal Touch</h2>
      <p>
        You’ll notice the Aquatron difference the moment you call our offices. No passionless automated system telling you which button to press to get to which department. Your call is answered by one of our three full time office team members who will listen to your needs, answer your questions, and schedule an appointment right there on the call.
      </p>
      <p>
        Our personalized approach continues throughout the installation or service experience. Whenever possible, we send our technicians back to the same projects they installed or serviced for maintenance so they stay familiar with the system and with the customer.
      </p>
      <h2>Unmatched Skill and Service</h2>
      <p>
        To preserve our reputation as a premier irrigation company, Aquatron Irrigation invests heavily in training our technicians so they are up to date with the latest advances in our industry. We also go the extra mile to keep our employees happy so our turnover rates are low. Most of our technicians have been with us for at least 10 years or longer. Not only does this ensure our customers get the best possible service, but it also helps our technicians stay familiar with our customers to develop positive long-term relationships. It’s just one reason why our satisfied clients return to us again and again.
      </p>
      <p>
        Whether you are installing an irrigation system, low-voltage landscape lighting, or landscape drainage, we go to great lengths to make sure the job is done right and to your complete satisfaction. To learn more about Aquatron Irrigation and the services we offer, contact us today.
      </p>
      <h2>Associations</h2>
      <p>
        Aquatron Irrigation specializes in irrigation installation and service, both commercial and residential. We have been in business in metro Atlanta since 1985. We install irrigation using trenchers, vibratory plowing, and hand digging. We also have a full maintenance team who can service and repair any irrigation system, large or small, old or newer. We will work with you to meet your irrigation needs and preferences.
      </p>
      <div className="logo-row" style={{ marginTop: 24 }}>
        {ASSOCIATIONS.map((logo) => (
          <img key={logo.src} src={logo.src} alt={logo.alt} />
        ))}
      </div>
          <h2>Learn more</h2>
          <div className="cards-2" style={{ marginTop: 16 }}>
            {[
              { href: "/irrigation/our-story", label: "Our story" },
              { href: "/the-aquatron-difference", label: "The Aquatron difference" },
              { href: "/irrigation/meet-our-team", label: "Meet our team" },
              { href: "/irrigation/testimonials", label: "Testimonials" },
            ].map((l) => (
              <Link key={l.href} className="card" href={l.href} style={{ padding: 20, textDecoration: "none" }}>
                <span className="more" style={{ paddingTop: 0, justifyContent: "space-between" }}>
                  {l.label}
                  <Icon name="arrow" size={16} />
                </span>
              </Link>
            ))}
          </div>
        </article>
        <EstimateAside />
      </div>
    </>
  );
}
