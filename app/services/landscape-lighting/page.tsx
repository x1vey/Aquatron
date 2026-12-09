import type { Metadata } from "next";
import { ContactBand } from "@/components/ContactBand";
import { EstimateAside } from "@/components/EstimateAside";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Landscape Lighting Services" };

export default function LightingServicePage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title="Landscape lighting"
        crumbs={[{ href: "/services", label: "Services" }]}
        lede={"A well-designed landscape lighting system is an elegant finishing touch to any landscaped outdoor space."}
      />
      <div className="band layout-aside">
        <article className="prose">
        <p>
          Outdoor lighting improves curb appeal and adds ambience to your evening backyard gatherings. Lighted paths and driveways also make these walkways safer at night for guests making their way to and from your door. That said, it’s important to work with experienced professionals to ensure your landscape lighting is installed safely and efficiently. At Aquatron Irrigation, our lighting specialists are highly experienced in designing and installing low-voltage landscape lighting that perfectly and safely enhances your outdoor spaces.
        </p>
        <h2>Lighting Installation</h2>
        <p>Before installing any lighting system, we look over the space and confer with you to determine your outdoor lighting needs. We evaluate the following installation factors:</p>
        <ul>
          <li>Where lighting is to be placed (e.g., driveways, pathways, flower beds, shrubs, trees, focal points, patios, etc.)</li>
          <li>Transformer and power supply needs for safe operation</li>
          <li>Any configuration or design challenges we might face in the space and how to resolve them</li>
        </ul>
        <p>
          We then design and install and attractive lighting system with long-lasting LED lights — customized to the specific needs of your home. We take care to meet safety standards while installing the lights as unobtrusively as possible.
        </p>
        <h2>Inspection, Service and Maintenance</h2>
        <p>
          Because even the most attractive landscape lighting can deteriorate over time, Aquatron also offers quality inspection and maintenance services to keep your existing lighting system in perfect working order. We will turn on the lights, look for outages and replace burnt out or missing bulbs. We’ll also make sure your fixtures are properly aligned, cleaned and cleared of debris. When we’re finished, your lighting system will look as good as new!
        </p>
        <p>
          A poorly installed landscape lighting system can look incomplete and unattractive, not to mention present electrical safety issues and add unwanted costs to your energy bills. For best results and peace of mind, have your lighting system installed and maintained by trusted professionals. Aquatron Irrigation has been serving the needs of Atlanta homeowners for many years, and we are dedicated to complete customer satisfaction, Contact us today for help with your landscape lighting needs.
        </p>
        </article>
        <EstimateAside />
      </div>
      <ContactBand />
    </>
  );
}
