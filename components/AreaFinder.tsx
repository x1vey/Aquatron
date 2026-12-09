"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import { CITIES, PHONE_DISPLAY, PHONE_TEL, ZIPS } from "@/lib/company";

export function AreaFinder() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const cities = useMemo(() => CITIES.filter((city) => !q || city.toLowerCase().includes(q)), [q]);
  const zips = useMemo(() => ZIPS.filter((zip) => !q || zip.includes(q)), [q]);

  const exactCity = CITIES.find((c) => c.toLowerCase() === q);
  const exactZip = ZIPS.find((z) => z === q);
  const looksLikeZip = /^\d{5}$/.test(q);
  const served = exactCity ?? exactZip ?? (cities.length === 1 && !looksLikeZip ? cities[0] : undefined);
  const notServed = q.length > 0 && (looksLikeZip ? !exactZip : cities.length === 0 && zips.length === 0);

  return (
    <div>
      <label className="search" style={{ width: "min(100%, 420px)" }}>
        <span>Check your city or ZIP code</span>
        <span className="search-box">
          <Icon name="search" size={18} />
          <input
            className="input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="e.g. Alpharetta or 30004"
            type="text"
            autoComplete="postal-code"
            enterKeyHint="search"
          />
          {query ? (
            <button className="search-clear" type="button" onClick={() => setQuery("")} aria-label="Clear search">
              <Icon name="close" size={16} />
            </button>
          ) : null}
        </span>
      </label>

      <div aria-live="polite">
        {served ? (
          <div className="callout">
            <span className="callout-msg">
              <span className="lamp ok" aria-hidden="true" />
              Good news, we service {served}.
            </span>
            <Link className="btn btn-primary btn-sm" href="/contact">
              Get an estimate
            </Link>
          </div>
        ) : notServed ? (
          <div className="callout">
            <span className="callout-msg">
              <span className="lamp warn" aria-hidden="true" />
              {query.trim()} isn&apos;t on our list. Call us, we may still be able to help.
            </span>
            <a className="btn btn-secondary btn-sm" href={`tel:${PHONE_TEL}`}>
              <Icon name="phone" size={16} />
              {PHONE_DISPLAY}
            </a>
          </div>
        ) : null}
      </div>

      <h2 style={{ marginTop: 40, fontSize: "1.6rem" }}>Cities we serve</h2>
      {cities.length === 0 ? (
        <p className="hint" style={{ marginTop: 12 }}>No cities match that search.</p>
      ) : (
        <div className="chips">
          {cities.map((city) => (
            <span className={`chip${q && city.toLowerCase().includes(q) ? " hit" : ""}`} key={city}>
              {city}
            </span>
          ))}
        </div>
      )}
      <h2 style={{ marginTop: 40, fontSize: "1.6rem" }}>ZIP codes we serve</h2>
      {zips.length === 0 ? (
        <p className="hint" style={{ marginTop: 12 }}>No ZIP codes match that search.</p>
      ) : (
        <div className="zips">
          {zips.map((zip) => (
            <span className={`zip${q && zip.includes(q) ? " hit" : ""}`} key={zip}>
              {zip}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
