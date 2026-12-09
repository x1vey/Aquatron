import type { Metadata } from "next";
import { EstimateAside } from "@/components/EstimateAside";
import { CountUp } from "@/components/Motion";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "The Aquatron Difference" };

export default function DifferencePage() {
  return (
    <>
      <PageHero
        kicker="About us"
        title="The Aquatron difference"
        crumbs={[{ href: "/irrigation", label: "About us" }]}
        lede="Quality, experience and professionalism, with a live person on the phone every time you call."
      />
      <div className="band">
      <div className="facts">
        <div className="fact"><CountUp value="1985" /><span>Serving Atlanta</span></div>
        <div className="fact"><CountUp value="20,000+" /><span>Sprinkler systems installed</span></div>
        <div className="fact"><CountUp value="50,000+" /><span>Service calls</span></div>
        <div className="fact"><CountUp value="100+" /><span>Years of manager experience</span></div>
      </div>
      <div className="layout-aside" style={{ marginTop: 40 }}>
        <div className="prose">
        <p>
          What separates us from other irrigation and landscape contractors? Several factors: quality, experience, and professionalism just to name a few. Our four irrigation managers have over one hundred years of combined irrigation experience in the Atlanta area. Aquatron has installed well over 20,000 sprinkler systems throughout the 39 years that we have been in business. Our Service department has performed over 50,000 service calls. We have over 20 employees and many of them have been with us for over 20 years, and those that have yet to reach the 20-year mark have been with us for over 10 years. We are truly a family and firmly believe that we are only as good as our employees.
        </p>
        <p>
          Our daily goal is to provide each and every customer with the absolute best possible service and personal attention. There is always a live person to answer the phone when you call and we strive to provide timely service to attend to your irrigation needs.
        </p>
        <p>
          Once you contact us for an irrigation system installation we will design a system based on your specific irrigation needs and desires and provide you with a detailed estimate. We can provide basic irrigation systems with simple-to-use controllers, to more advanced systems that you can control with wi-fi and an app on your smart phone from anywhere in the world. We can also install a system that monitors your irrigation system and will send you alerts when there is a leak or when you need service. We are a Rain Bird Select contractor and use the most efficient water saving products on the market. We install commercial grade irrigation products, not entry-level products and as such provide an industry leading, unmatched warranty. On all of our sprinkler systems we install a master valve at the point of connection that is a safety valve. This valve is designed to shut off in the event of a leak providing you with peace of mind. We also install swing joints on all of our irrigation systems. Swing joints are far superior to flex pipe as swing joints allow the sprinkler heads to better tolerate impact from being run over. We pay particular attention to the routing of the irrigation lines to minimize the damage to your lawn. In most cases, you won’t even be able to tell that we have been there!
        </p>
        <p>
          We design and install superior irrigation systems that will operate trouble-free for years to come while providing you with exceptional customer service throughout the entire process. Your complete satisfaction is our top priority. We stand by our work. That is the Aquatron Difference.
        </p>
        </div>
        <EstimateAside />
        </div>
      </div>
    </>
  );
}
