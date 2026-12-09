"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { Icon } from "@/components/Icon";
import { PHONE_TEL } from "@/lib/company";

const HIDDEN_ON = ["/contact", "/thank-you"];

/** Phone-sized sticky bar: the two things visitors come to do. */
export function ActionBar() {
  const pathname = usePathname();
  const hidden = HIDDEN_ON.includes(pathname);

  useEffect(() => {
    document.body.classList.toggle("no-action-bar", hidden);
  }, [hidden]);

  if (hidden) return null;
  return (
    <div className="action-bar">
      <a className="btn btn-secondary" href={`tel:${PHONE_TEL}`}>
        <Icon name="phone" size={16} />
        Call us
      </a>
      <Link className="btn btn-primary" href="/contact">
        Get an estimate
      </Link>
    </div>
  );
}
