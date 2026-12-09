import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/company";

export const metadata: Metadata = { title: "Thank you", robots: { index: false } };

export default async function ThankYouPage({ searchParams }: { searchParams: Promise<{ intent?: string }> }) {
  const { intent } = await searchParams;
  const career = intent === "career";
  return (
    <section className="band done" style={{ minHeight: "55vh" }}>
      <div className="done-icon">
        <Icon name="check" size={28} />
      </div>
      <p className="kicker">{career ? "Application received" : "Request received"}</p>
      <h1 className="display" style={{ fontSize: "clamp(2.25rem, 5vw, 3.5rem)", maxWidth: "18ch" }}>
        Thanks for contacting us! We will get in touch with you shortly.
      </h1>
      <p className="lede" style={{ marginTop: 16 }}>
        Need us sooner? Call <a href={`tel:${PHONE_TEL}`} style={{ color: "var(--primary)", fontWeight: 600 }}>{PHONE_DISPLAY}</a>.
      </p>
      <div className="actions">
        <Link className="btn btn-primary" href="/">
          Back to home
        </Link>
        <Link className="btn btn-secondary" href={career ? "/careers" : "/services"}>
          {career ? "Back to careers" : "Browse our services"}
        </Link>
      </div>
    </section>
  );
}
