import { Icon } from "@/components/Icon";
import { InquiryForm } from "@/components/InquiryForm";
import { ADDRESS_LINES, PHONE_DISPLAY, PHONE_TEL } from "@/lib/company";

export function ContactBand({
  title = "Get a free estimate",
  lede = "Tell us what you need and we'll call you back to schedule a visit. A real person answers every call.",
}: {
  title?: string;
  lede?: string;
}) {
  return (
    <section className="surface" aria-labelledby="contact-band-title">
      <div className="band split top">
        <div>
          <p className="kicker">Contact us</p>
          <h2 id="contact-band-title">{title}</h2>
          <p>{lede}</p>
          <div className="office">
            <div>
              <h3 className="office-h">Prefer to talk?</h3>
              <a className="big" href={`tel:${PHONE_TEL}`}>
                {PHONE_DISPLAY}
              </a>
            </div>
            <div>
              <h3 className="office-h">Office</h3>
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
      </div>
    </section>
  );
}
