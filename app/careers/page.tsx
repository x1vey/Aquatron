import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { InquiryForm } from "@/components/InquiryForm";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Careers" };

export default function CareersPage() {
  return (
    <>
      <PageHero
        kicker="Careers"
        title="Join the Aquatron team"
        lede="Now hiring in Alpharetta, GA. Most of our technicians have been with us for 10 years or longer."
      >
        <a className="btn btn-primary" href="#apply">
          Apply now
        </a>
      </PageHero>
      <section className="band">
        <h2 style={{ fontSize: "1.6rem", marginBottom: 16 }}>Open roles</h2>
        <div className="cards-3" style={{ marginBottom: 32 }}>
          <a className="card" href="#foreman">
            <h3>Irrigation installation foreman</h3>
            <p>Full-time · Alpharetta, GA</p>
            <span className="more">Read the details<Icon name="arrow" size={16} /></span>
          </a>
          <Link className="card" href="/service-techs">
            <h3>Service technicians</h3>
            <p>Alpharetta, GA</p>
            <span className="more">View role<Icon name="arrow" size={16} /></span>
          </Link>
          <Link className="card" href="/installation-techs">
            <h3>Installation technicians</h3>
            <p>Alpharetta, GA</p>
            <span className="more">View role<Icon name="arrow" size={16} /></span>
          </Link>
        </div>
        <article id="foreman" className="job prose" style={{ maxWidth: "none" }}>
          <p className="kicker">Featured role</p>
          <h2>Irrigation installation foreman</h2>
          <ul className="meta">
            <li>155 Anderson Rd., Alpharetta, GA 30004</li>
            <li>Full-time · on site, not remote</li>
            <li>$59,051 to $60,000 per year</li>
          </ul>
          <h3>What you&apos;ll do</h3>
          <ul>
            <li>Installs landscape irrigation by hand and machine using shovels, trenchers, and/or vibratory plow.</li>
            <li>Operates trencher, vibratory plow, mini-skid, and boring unit.</li>
            <li>Installs underground and above ground low-voltage wire for lighting and irrigation.</li>
            <li>Specializes in two-wire irrigation installation with grounding protection and decoder valves.</li>
            <li>Reads irrigation plans and interprets plan in order to correctly install irrigation, drainage, and landscape lighting.</li>
            <li>Has the knowledge to make needed adjustments to irrigation plans during installation based on unexpected variances in installation site conditions or current construction progress.</li>
            <li>Understands future and current landscape conditions and layouts as well as plant material specifics in order to install and adjust proper irrigation which will provide the correct precipitation pattern and precipitation rates.</li>
            <li>Makes directional bores and pulls irrigation pipe or conduit through bore.</li>
            <li>Performs irrigation plumbing and oversees irrigation plumber on the irrigation crew.</li>
            <li>Quality control irrigation, drainage, and landscape lighting installation while installation in progress and after completion of installation.</li>
            <li>Directs all members of the installation crew including laborers, plumbers, and drivers.</li>
            <li>Capable of troubleshooting irrigation and landscape lighting installation issues.</li>
            <li>Capable of troubleshooting irrigation and landscape lighting issues from a maintenance level included repairing physical and electronic damage, diagnosing and then repairing unknown issues, adjusting watering times based on seasonal weather demands.</li>
          </ul>
          <h3>What you need</h3>
          <ul>
            <li>5 years minimum experience in installation of landscape irrigation systems, running Case and Ditch Witch trenchers, vibra plows, and mini skids.</li>
            <li>Ability to trouble shoot conventional and 2 wire irrigation systems.</li>
          </ul>
          <p style={{ marginTop: 16 }}>Or mail your resume to Crystal Crouch, General Manager, 155 Anderson Rd., Alpharetta, GA 30004.</p>
        </article>
        <div id="apply" style={{ marginTop: 32, maxWidth: 820 }}>
          <InquiryForm intent="career" />
        </div>
      </section>
    </>
  );
}
