import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useOutlet } from "react-router-dom";

import { profile } from "../data/profile";
import { useScrollProgress, useTheme } from "../hooks/hooks";
import CommandPalette from "./CommandPalette";
import { MoonIcon, SearchIcon, SunIcon } from "./Icons";

declare global {
  interface Window {
    goatcounter?: { count?: (o: { path: string }) => void };
  }
}

/** Keeps the outlet a page was mounted with, so exit animations show the old page. */
function FrozenOutlet() {
  const outlet = useOutlet();
  const [frozen] = useState(outlet);
  return frozen;
}

const NAV = [
  { to: "/", label: "Home", end: true },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/skills", label: "Skills" },
  { to: "/about", label: "About" },
];

export default function Layout() {
  const { progress, scrolled } = useScrollProgress();
  const { theme, toggle } = useTheme();
  const [menu, setMenu] = useState(false);
  const [palette, setPalette] = useState(false);
  const location = useLocation();

  // Privacy-friendly page counts (GoatCounter: no cookies, no personal data). One count per route.
  useEffect(() => {
    // The counter script loads async: send now if ready, else retry for up to 10s (slow phones).
    let tries = 0;
    const tick = () => {
      if (window.goatcounter?.count) return void window.goatcounter.count({ path: location.pathname });
      if (++tries < 20) t = setTimeout(tick, 500);
    };
    let t = setTimeout(tick, 0);
    return () => clearTimeout(t);
  }, [location.pathname]);

  // Close the mobile menu on route change
  useEffect(() => setMenu(false), [location.pathname]);

  // ⌘K / Ctrl+K opens the palette
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((p) => !p);
      }
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);

  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <header className={`nav ${scrolled ? "scrolled" : ""}`}>
        <Link to="/" className="logo" aria-label="Home">
          <span className="logo-bracket">{"{"}</span>ria<span className="logo-dot">.</span>gupta<span className="logo-bracket">{"}"}</span>
        </Link>
        <nav className={`nav-links ${menu ? "open" : ""}`}>
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => (isActive ? "active" : "")}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="kbar-btn" onClick={() => setPalette(true)} aria-label="Open command palette">
            <SearchIcon />
            <span>Search</span>
            <kbd>⌘K</kbd>
          </button>
          <button className="icon-btn" onClick={toggle} aria-label="Toggle light/dark theme" title="Toggle theme">
            {theme === "dark" ? <MoonIcon /> : <SunIcon />}
          </button>
          <a className="btn btn-small resume-btn" href={profile.links.resume} target="_blank" rel="noopener noreferrer">
            Résumé ↗
          </a>
          <button className="icon-btn menu-btn" onClick={() => setMenu((m) => !m)} aria-label="Menu" aria-expanded={menu}>
            ☰
          </button>
        </div>
      </header>

      <AnimatePresence
        mode="wait"
        onExitComplete={() => {
          const target = window.location.hash && document.querySelector(window.location.hash);
          if (target) target.scrollIntoView();
          else window.scrollTo({ top: 0 });
        }}
      >
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
        >
          <FrozenOutlet />
        </motion.main>
      </AnimatePresence>

      <footer className="footer">
        <div className="footer-links">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to}>{n.label}</Link>
          ))}
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
        <p className="footer-hint">
          psst: press <kbd>⌘</kbd> <kbd>K</kbd> to jump anywhere
        </p>
      </footer>

      <CommandPalette open={palette} setOpen={setPalette} />
    </>
  );
}
