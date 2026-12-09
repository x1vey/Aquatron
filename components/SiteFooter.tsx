import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ADDRESS_LINES, EMAIL, FACEBOOK, INSTAGRAM, PHONE_DISPLAY, PHONE_TEL } from "@/lib/company";

export function SiteFooter() {
  return (
    <footer className="site-footer on-night">
      <div className="footer-inner">
        <div>
          <p className="footer-brand">Aquatron Irrigation</p>
          <div className="footer-contact">
            <a href={`tel:${PHONE_TEL}`}>
              <Icon name="phone" size={16} />
              {PHONE_DISPLAY}
            </a>
            <a href={`mailto:${EMAIL}`}>
              <Icon name="mail" size={16} />
              {EMAIL}
            </a>
            <span style={{ display: "inline-flex", gap: 8 }}>
              <Icon name="pin" size={16} />
              <span>
                {ADDRESS_LINES[0]}, {ADDRESS_LINES[1]}
              </span>
            </span>
          </div>
          <div className="socials">
            <a href={FACEBOOK} target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer">
              Instagram
            </a>
          </div>
        </div>
        <div>
          <h2>Services</h2>
          <ul>
            <li><Link href="/services/irrigation">Irrigation</Link></li>
            <li><Link href="/services/landscape-lighting">Landscape lighting</Link></li>
            <li><Link href="/services/drainage">Drainage</Link></li>
            <li><Link href="/services/winterization">Winterization</Link></li>
            <li><Link href="/services/service-area">Service area</Link></li>
          </ul>
        </div>
        <div>
          <h2>Company</h2>
          <ul>
            <li><Link href="/irrigation">About us</Link></li>
            <li><Link href="/irrigation/our-story">Our story</Link></li>
            <li><Link href="/the-aquatron-difference">The Aquatron difference</Link></li>
            <li><Link href="/irrigation/testimonials">Testimonials</Link></li>
            <li><Link href="/careers">Careers</Link></li>
          </ul>
        </div>
        <div>
          <h2>Explore</h2>
          <ul>
            <li><Link href="/products">Products</Link></li>
            <li><Link href="/photo-gallery">Photo gallery</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/privacy-policy">Privacy policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="legal">
        <span>© {new Date().getFullYear()} Aquatron Irrigation, Inc. All rights reserved.</span>
        <span>Serving metro Atlanta since 1985</span>
      </div>
    </footer>
  );
}
