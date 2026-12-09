import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/company";

export function EstimateAside({
  title = "Get a free estimate",
  body = "Tell us about your property and we'll set up a visit. A real person always answers.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <aside className="aside-card" aria-label="Get an estimate">
      <h2>{title}</h2>
      <p>{body}</p>
      <div className="actions">
        <Link className="btn btn-primary" href="/contact">
          Get an estimate
        </Link>
        <a className="btn btn-secondary" href={`tel:${PHONE_TEL}`}>
          <Icon name="phone" size={16} />
          {PHONE_DISPLAY}
        </a>
      </div>
    </aside>
  );
}
