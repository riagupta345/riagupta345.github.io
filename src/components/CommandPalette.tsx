import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { copyText, getTheme, setTheme } from "../hooks/hooks";
import { SearchIcon } from "./Icons";
import { useToast } from "./Toast";

interface Item {
  id: string;
  label: string;
  group: string;
  hint?: string;
  run: () => void;
}

/** ⌘K / Ctrl+K command palette for navigating the site. */
export default function CommandPalette({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const toast = useToast();

  const items: Item[] = useMemo(() => {
    const go = (to: string) => () => navigate(to);
    const ext = (url: string) => () => window.open(url, "_blank", "noopener");
    return [
      { id: "home", label: "Home", group: "Pages", run: go("/") },
      { id: "exp", label: "Experience", group: "Pages", run: go("/experience") },
      { id: "skills", label: "Skills", group: "Pages", run: go("/skills") },
      { id: "proj", label: "Projects", group: "Pages", run: go("/projects") },
      { id: "about", label: "About", group: "Pages", run: go("/about") },
      ...projects.map((p) => ({ id: p.slug, label: p.title, group: "Projects", hint: p.dates, run: go(`/projects/${p.slug}`) })),
      { id: "theme", label: "Toggle light / dark theme", group: "Actions", run: () => setTheme(getTheme() === "dark" ? "light" : "dark") },
      ...profile.emails.map((e) => ({
        id: e,
        label: `Copy ${e}`,
        group: "Actions",
        run: async () => toast((await copyText(e)) ? `Copied ${e} ✓` : e),
      })),
      { id: "resume", label: "Open résumé", group: "Links", hint: "Google Drive", run: ext(profile.links.resume) },
      { id: "li", label: "LinkedIn", group: "Links", run: ext(profile.links.linkedin) },
      { id: "gh", label: "GitHub", group: "Links", run: ext(profile.links.github) },
    ];
  }, [navigate, toast]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? items.filter((i) => `${i.label} ${i.group}`.toLowerCase().includes(s)) : items;
  }, [q, items]);

  useEffect(() => {
    if (open) {
      setQ("");
      setSel(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);
  useEffect(() => setSel(0), [q]);

  const choose = (i: Item | undefined) => {
    if (!i) return;
    setOpen(false);
    i.run();
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => Math.min(filtered.length - 1, s + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(0, s - 1));
    } else if (e.key === "Enter") choose(filtered[sel]);
    else if (e.key === "Escape") setOpen(false);
  };

  let lastGroup = "";
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="palette-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
          <motion.div
            className="palette"
            role="dialog"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="palette-input">
              <SearchIcon />
              <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} placeholder="Jump to a page, project or action…" aria-label="Search" />
              <kbd>esc</kbd>
            </div>
            <ul className="palette-list">
              {filtered.length === 0 && <li className="palette-empty">No results for "{q}"</li>}
              {filtered.map((it, idx) => {
                const header = it.group !== lastGroup ? ((lastGroup = it.group), <li key={`g-${it.group}`} className="palette-group">{it.group}</li>) : null;
                return [
                  header,
                  <li
                    key={it.id}
                    className={`palette-item ${idx === sel ? "sel" : ""}`}
                    onMouseEnter={() => setSel(idx)}
                    onClick={() => choose(it)}
                  >
                    <span>{it.label}</span>
                    {it.hint && <span className="palette-hint">{it.hint}</span>}
                  </li>,
                ];
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
