"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import type { Product } from "@/lib/catalog";

export function Catalogue({ products, noun = "products" }: { products: Product[]; noun?: string }) {
  const [query, setQuery] = useState("");
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter((item) => item.name.toLowerCase().includes(q));
  }, [products, query]);

  return (
    <div>
      <div className="catalog-bar">
        <label className="search">
          <span>Search {noun}</span>
          <span className="search-box">
            <Icon name="search" size={18} />
            <input
              className="input"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name"
              type="text"
              enterKeyHint="search"
            />
            {query ? (
              <button className="search-clear" type="button" onClick={() => setQuery("")} aria-label="Clear search">
                <Icon name="close" size={16} />
              </button>
            ) : null}
          </span>
        </label>
        <p className="result-count" aria-live="polite">
          {shown.length === products.length
            ? `${products.length} ${noun} · tap one to open its spec sheet`
            : `Showing ${shown.length} of ${products.length}`}
        </p>
      </div>
      {shown.length === 0 ? (
        <div className="empty">
          <p>No {noun} match &ldquo;{query}&rdquo;.</p>
          <button className="btn btn-secondary btn-sm" type="button" onClick={() => setQuery("")}>
            Clear search
          </button>
        </div>
      ) : (
        <div className="product-grid">
          {shown.map((product) => (
            <a
              className="product"
              key={product.name}
              href={product.spec}
              target="_blank"
              rel="noreferrer"
              aria-label={`${product.name}, open spec sheet in a new tab`}
            >
              <div className="product-visual">
                <img src={product.image} alt="" loading="lazy" decoding="async" />
              </div>
              <div className="product-body">
                <h3>{product.name}</h3>
                <span className="spec">
                  Spec sheet
                  <Icon name="external" size={14} />
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export function MakerRow({ images }: { images: string[] }) {
  return (
    <div className="makers" aria-label="Manufacturers">
      {images.map((src) => (
        <img key={src} src={src} alt="" loading="lazy" />
      ))}
    </div>
  );
}
