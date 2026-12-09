import type { Metadata } from "next";
import { ContactBand } from "@/components/ContactBand";
import { EstimateAside } from "@/components/EstimateAside";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Drainage Services" };

export default function DrainagePage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title="Drainage"
        crumbs={[{ href: "/services", label: "Services" }]}
        lede={"Aquatron Irrigation can install strategic drainage systems to divert ponding water away from your property."}
      />
      <div className="band layout-aside">
        <article className="prose">
        <p>
          Poor drainage around your property is more than just an inconvenience; it’s a disaster waiting to happen. During periods of heavy rain, ponding water around your property can seep into the foundation, causing it to bulge and/or crack — not to mention the threats of toxic mold and dry rot.
        </p>
        <h2>What We Do</h2>
        <p>
          When installing drainage systems, our experienced technicians will perform an analysis of your property, noting areas of poor drainage. We then design an individualize drainage system to send water away from the home rather than toward it. This system may involve any/all of the following components:
        </p>
        <ul>
          <li>Underground piping that connects to your home’s downspout connectors, sending roof water to a designated area away from the home so the water doesn’t pond next to it.</li>
          <li>French drains that allow rain water to disperse gradually and safely into the soil away from your home.</li>
          <li>Drain boxes to control areas of naturally heavy ponding, allowing surface water to collect and drain into the piping system.</li>
        </ul>
        <h2>Unmatched Experience and Service</h2>
        <p>
          Serving Atlanta since 1985, Aquatron Irrigation has built a reputation for knowledge, experience and service when it comes to outdoor irrigation and landscaping enhancements. Most of our technicians have been with us 10 years or longer and have plenty of experience designing solutions for even the most difficult property drainage challenges.
        </p>
        <p>
          Don’t wait until your foundation is damaged to do something about the ponding water around your property. Our skilled team can save you tens of thousands of dollars in costly repairs by customizing the perfect drainage solution for your home or business. Contact us today to learn more.
        </p>
        </article>
        <EstimateAside />
      </div>
      <ContactBand />
    </>
  );
}
