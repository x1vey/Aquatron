import type { Metadata } from "next";
import { ContactBand } from "@/components/ContactBand";
import { EstimateAside } from "@/components/EstimateAside";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Irrigation Services" };

export default function IrrigationServicePage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title="Irrigation"
        crumbs={[{ href: "/services", label: "Services" }]}
        lede={"Landscaping provides the curb appeal, natural beauty and serenity that makes your house a home."}
      />
      <div className="band layout-aside">
        <article className="prose">
        <p>
          Aquatron Irrigation helps you protect your landscaping investment by installing high-quality, low-maintenance underground irrigation systems to keep your lawns, gardens and flowerbeds lush and healthy. We have been serving the irrigation needs of Atlantans for more than 30 years, and our technicians bring many years of proven experience to every project we undertake.
        </p>
        <h2>Our Process</h2>
        <p>We begin and end every installation with complete customer satisfaction in mind. Our process is as follows:</p>
        <ul>
          <li>Our technicians visit the property to discuss your irrigation desires and needs</li>
          <li>We analyze the property, making note of any potential challenges and devising solutions</li>
          <li>We design a system individualized to your property’s landscaping needs</li>
          <li>We install the system in the least intrusive manner possible, using a vibratory plow whenever feasible to pull the piping under the ground with minimal disruption of the soil</li>
          <li>We install safety valves to prevent leaks and system failures to help keep your system worry-free</li>
          <li>We make sure you know how to program and run the system</li>
          <li>We make future visits on request for troubleshooting and maintenance</li>
        </ul>
        <h2>Smart Irrigation Systems</h2>
        <p>
          Technology has revolutionized our industry over the past several years, which is why we are pleased to offer state-of-the-art “smart” irrigation systems. These systems include sensors that monitor weather conditions, soil moisture and evaporation rates and automatically adjust your watering schedule to accommodate changes over time. The system also includes a wi-fi controller which can be operated remotely. The advantages of smart irrigation:
        </p>
        <ul>
          <li>Save on operating costs: Automatic adjustments means you use less water, saving on your utility bills.</li>
          <li>Better for the environment: Using only the water you need helps conserve our most important natural resource.</li>
          <li>Worry-free convenience: A system that monitors and adapts to changing conditions allows you to “set it and forget it,” freeing you to focus on other things.</li>
        </ul>
        <p>
          With many years of proven experience and a stellar customer satisfaction rate, it’s little wonder that Aquatron Irrigation is Atlanta’s most trusted and complete irrigation company. Let us meet your lawn and landscape irrigation needs. Contact us today for a free evaluation.
        </p>
        <h2>Irrigation Videos</h2>
        <div className="video-grid">
          <iframe
            src="https://www.youtube.com/embed/kQWJUFd76G4"
            title="Irrigation video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
          <iframe
            src="https://www.youtube.com/embed/Hn0X-AIX8JU"
            title="Irrigation video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        </article>
        <EstimateAside />
      </div>
      <ContactBand />
    </>
  );
}
