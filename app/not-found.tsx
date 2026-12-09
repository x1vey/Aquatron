import Link from "next/link";

export default function NotFound() {
  return (
    <section className="band" style={{ minHeight: "55vh" }}>
      <p className="kicker">Page not found</p>
      <h1 className="display" style={{ fontSize: "clamp(2.25rem, 5vw, 3.5rem)" }}>
        We couldn&apos;t find that page.
      </h1>
      <p className="lede" style={{ marginTop: 16 }}>It may have moved. Try one of these instead.</p>
      <div className="actions">
        <Link className="btn btn-primary" href="/">
          Back to home
        </Link>
        <Link className="btn btn-secondary" href="/services">
          Our services
        </Link>
        <Link className="btn btn-secondary" href="/contact">
          Contact us
        </Link>
      </div>
    </section>
  );
}
