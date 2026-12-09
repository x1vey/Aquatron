import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { InquiryForm } from "@/components/InquiryForm";
import { ADDRESS_LINES, EMAIL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/company";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Aquatron Irrigation offers irrigation, drainage, landscape lighting, outdoor audio, & mosquito control services in Atlanta. Contact us today to learn more.",
};

export default function ContactPage() {
  return (
    <section className="band split top">
      <div>
        <p className="kicker">Contact</p>
        <h1 className="display" style={{ fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)" }}>
          Need a quote or service? We&apos;re here to help.
        </h1>
        <p className="lede" style={{ marginTop: 16 }}>
          Fill in the form, or call us. A real person always answers and can book your visit on the spot.
        </p>
        <div className="office">
          <div>
            <h2>Call</h2>
            <a className="big" href={`tel:${PHONE_TEL}`}>
              {PHONE_DISPLAY}
            </a>
          </div>
          <div>
            <h2>Email</h2>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
          <div>
            <h2>Office</h2>
            <p style={{ display: "flex", gap: 8 }}>
              <Icon name="pin" size={18} />
              <span>
                {ADDRESS_LINES[0]}
                <br />
                {ADDRESS_LINES[1]}
              </span>
            </p>
          </div>
        </div>
      </div>
      <InquiryForm />
    </section>
  );
}
