"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";

export function Gallery({ images, label }: { images: string[]; label: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);

  const step = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length],
  );

  const close = useCallback(() => {
    setIndex(null);
    openerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (index === null) return;
    document.body.classList.add("no-scroll");
    closeRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
    // Only re-run when opening/closing, not on every slide change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index === null, close, step]);

  return (
    <>
      <div className="gallery-grid">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={(e) => {
              openerRef.current = e.currentTarget;
              setIndex(i);
            }}
            aria-label={`View ${label.toLowerCase()} photo ${i + 1} of ${images.length}`}
          >
            <img src={src} alt="" loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      {index !== null ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${label} photos`}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="lightbox-top">
            <span className="lightbox-count" aria-live="polite">
              {index + 1} / {images.length}
            </span>
            <button ref={closeRef} className="lb-btn" type="button" onClick={close} aria-label="Close photo viewer">
              <Icon name="close" size={20} />
            </button>
          </div>
          <div
            className="lightbox-stage"
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <button className="lb-btn" type="button" onClick={() => step(-1)} aria-label="Previous photo">
              <Icon name="left" size={22} />
            </button>
            <img src={images[index]} alt={`${label} photo ${index + 1}`} />
            <button className="lb-btn" type="button" onClick={() => step(1)} aria-label="Next photo">
              <Icon name="right" size={22} />
            </button>
          </div>
          <p className="lightbox-hint">Swipe to see more · tap outside to close</p>
        </div>
      ) : null}
    </>
  );
}
