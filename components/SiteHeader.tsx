"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { NAV, PHONE_DISPLAY, PHONE_TEL, type NavItem } from "@/lib/company";

function isInSection(item: NavItem, pathname: string) {
  if (pathname === item.href) return true;
  if (item.children?.some((c) => pathname === c.href || pathname.startsWith(c.href + "/"))) return true;
  return item.href !== "/" && pathname.startsWith(item.href + "/");
}

export function SiteHeader() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const hoverTimer = useRef<number | null>(null);

  // Close everything on navigation.
  useEffect(() => {
    setDrawerOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  // Header gets a shadow once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Open the drawer on the section the visitor is in.
  useEffect(() => {
    if (!drawerOpen) return;
    const current = NAV.find((item) => item.children && isInSection(item, pathname));
    setExpanded(current ? current.href : null);
  }, [drawerOpen, pathname]);

  // Lock page scroll behind the drawer.
  useEffect(() => {
    document.body.classList.toggle("no-scroll", drawerOpen);
    return () => document.body.classList.remove("no-scroll");
  }, [drawerOpen]);

  // Escape and outside click close menus.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setDrawerOpen(false);
      }
    }
    function onPointer(event: PointerEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) setOpenMenu(null);
    }
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  // Close the drawer if the window grows to desktop width.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1141px)");
    const onChange = () => mq.matches && setDrawerOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  function hoverOpen(href: string, event: React.PointerEvent) {
    if (event.pointerType !== "mouse") return;
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    setOpenMenu(href);
  }
  function hoverClose(event: React.PointerEvent) {
    if (event.pointerType !== "mouse") return;
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpenMenu(null), 160);
  }

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="header-inner">
          <Link href="/" className="wordmark" aria-label="Aquatron Irrigation, home">
            <span className="wordmark-mark">
              <Icon name="drop" size={18} />
            </span>
            <span className="wordmark-text">
              <b>Aquatron</b>
              <small>Irrigation</small>
            </span>
          </Link>

          <nav ref={navRef} className="nav" aria-label="Main">
            {NAV.map((item) => {
              const active = isInSection(item, pathname);
              const open = openMenu === item.href;
              const panelId = `menu-${item.href.slice(1)}`;
              return (
                <div
                  className={`nav-item${item.children ? " has-menu" : ""}`}
                  key={item.href}
                  onPointerEnter={item.children ? (e) => hoverOpen(item.href, e) : undefined}
                  onPointerLeave={item.children ? hoverClose : undefined}
                >
                  <Link
                    className={`nav-link${active ? " is-active" : ""}${open ? " is-open" : ""}`}
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        className="nav-caret"
                        aria-expanded={open}
                        aria-controls={panelId}
                        aria-label={`Show ${item.label.toLowerCase()} pages`}
                        onClick={() => setOpenMenu(open ? null : item.href)}
                      >
                        <Icon name="chevron" size={14} />
                      </button>
                      <div id={panelId} className={`nav-panel${open ? " open" : ""}`}>
                        {item.children.map((child, i) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            style={{ "--i": i } as React.CSSProperties}
                            aria-current={pathname === child.href ? "page" : undefined}
                            tabIndex={open ? 0 : -1}
                          >
                            {child.label}
                            <Icon name="arrow" size={14} />
                          </Link>
                        ))}
                      </div>
                    </>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="header-end">
            <a className="phone-link" href={`tel:${PHONE_TEL}`}>
              <Icon name="phone" size={16} />
              {PHONE_DISPLAY}
            </a>
            <Link className="btn btn-primary btn-sm" href="/contact">
              Get an estimate
              <Icon name="arrow" size={14} />
            </Link>
            <a className="icon-btn" href={`tel:${PHONE_TEL}`} aria-label={`Call ${PHONE_DISPLAY}`}>
              <Icon name="phone" size={18} />
            </a>
            <button
              className={`menu-toggle${drawerOpen ? " is-open" : ""}`}
              type="button"
              aria-expanded={drawerOpen}
              aria-controls="mobile-menu"
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              onClick={() => setDrawerOpen((v) => !v)}
            >
              <span className="burger" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              {drawerOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`drawer${drawerOpen ? " open" : ""}`} aria-hidden={!drawerOpen} inert={!drawerOpen}>
        <nav aria-label="Mobile">
          <ul className="drawer-list">
            {[{ href: "/", label: "Home" } as NavItem, ...NAV].map((item, i) => {
              const active = item.href === "/" ? pathname === "/" : isInSection(item, pathname);
              const isOpen = expanded === item.href;
              const subId = `drawer-${item.href.slice(1) || "home"}`;
              return (
                <li key={item.href} style={{ "--i": i } as React.CSSProperties}>
                  <div className="drawer-row-wrap">
                    <Link
                      className={`drawer-row${active ? " is-active" : ""}`}
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                    {item.children ? (
                      <button
                        type="button"
                        className="drawer-caret"
                        aria-expanded={isOpen}
                        aria-controls={subId}
                        aria-label={`Show ${item.label.toLowerCase()} pages`}
                        onClick={() => setExpanded(isOpen ? null : item.href)}
                      >
                        <Icon name="chevron" size={20} />
                      </button>
                    ) : null}
                  </div>
                  {item.children ? (
                    <div id={subId} className={`drawer-sub${isOpen ? " open" : ""}`}>
                      <div>
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            tabIndex={isOpen ? 0 : -1}
                            aria-current={pathname === child.href ? "page" : undefined}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
          <div className="drawer-cta">
            <Link className="btn btn-primary btn-block" href="/contact">
              Get an estimate
              <Icon name="arrow" size={16} />
            </Link>
            <a className="btn btn-secondary btn-block" href={`tel:${PHONE_TEL}`}>
              <Icon name="phone" size={16} />
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
