"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/** Blocks that slide up into view as you scroll. Tagged automatically so pages stay plain. */
const REVEAL = [
  ".band-head",
  ".page-hero > *",
  ".split > *",
  ".cards-2 > *",
  ".cards-3 > *",
  ".cards-4 > *",
  ".steps > li",
  ".quotes > *",
  ".facts > *",
  ".product-grid > *",
  ".gallery-grid > *",
  ".layout-aside > *",
  ".prose > h2",
  ".job",
  ".callout",
  ".close-inner > *",
  ".footer-inner > *",
  ".marquee",
  ".chips",
  ".zips",
].join(",");

export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("reveal-ready");

    const els = Array.from(document.querySelectorAll<HTMLElement>(REVEAL)).filter(
      (el) => !el.closest(".hero") && !el.classList.contains("is-in"),
    );
    const vh = window.innerHeight;
    const pending: HTMLElement[] = [];
    for (const el of els) {
      // Already hidden by an earlier run (React runs effects twice in development): keep watching it.
      if (el.hasAttribute("data-reveal")) {
        pending.push(el);
        continue;
      }
      // Anything already on screen just shows; only content below the fold animates in.
      if (el.getBoundingClientRect().top < vh * 0.92) continue;
      el.setAttribute("data-reveal", "");
      const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
      const index = Math.min(Math.max(siblings.indexOf(el), 0), 3);
      el.style.setProperty("--d", `${index * 60}ms`);
      pending.push(el);
    }

    // Reveal anything that has reached the lower part of the screen, or that was scrolled past,
    // so fast scrolling or a scrollbar jump never leaves a section invisible.
    let timer = 0;
    const check = () => {
      timer = 0;
      const limit = window.innerHeight * 1.05;
      for (let i = pending.length - 1; i >= 0; i--) {
        const el = pending[i];
        if (el.getBoundingClientRect().top < limit) {
          el.classList.add("is-in");
          pending.splice(i, 1);
        }
      }
      if (!pending.length) stop();
    };
    const onScroll = () => {
      if (!timer) timer = window.setTimeout(check, 40);
    };
    const stop = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    check();

    return () => {
      stop();
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}

/** Counts a stat like "20,000+" up from zero the first time it scrolls into view. */
export function CountUp({ value }: { value: string }) {
  const match = value.match(/^(\D*)([\d,]+)(.*)$/);
  const target = match ? Number(match[2].replace(/,/g, "")) : NaN;
  const [shown, setShown] = useState(value);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    // Only big figures like "20,000+" count up; years and small numbers stay as written.
    if (!el || !match || Number.isNaN(target) || !match[2].includes(",")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [, pre, , post] = match;
    const useCommas = match[2].includes(",");
    const fmt = (n: number) => `${pre}${useCommas ? n.toLocaleString("en-US") : n}${post}`;
    const from = Math.round(target * 0.6);
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1100;
        const tick = (now: number) => {
          const t = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setShown(fmt(Math.round(from + (target - from) * eased)));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        setShown(fmt(from));
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <b ref={ref} aria-label={value}>
      {shown}
    </b>
  );
}
