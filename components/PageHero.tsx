import Link from "next/link";

export function PageHero({
  kicker,
  title,
  lede,
  crumbs,
  children,
}: {
  kicker?: string;
  title: string;
  lede?: React.ReactNode;
  crumbs?: { href: string; label: string }[];
  children?: React.ReactNode;
}) {
  return (
    <header className="page-hero">
      {crumbs?.length ? (
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.href} style={{ display: "contents" }}>
              <span aria-hidden="true">/</span>
              <Link href={c.href}>{c.label}</Link>
            </span>
          ))}
        </nav>
      ) : null}
      {kicker ? <p className="kicker">{kicker}</p> : null}
      <h1>{title}</h1>
      {lede ? <p className="lede">{lede}</p> : null}
      {children ? <div className="actions">{children}</div> : null}
    </header>
  );
}
