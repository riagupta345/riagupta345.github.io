import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { profile } from "../data/profile";
import { Reveal } from "./ui";

const groups = Object.keys(profile.skills);
const ALL = "All";

/** Skills as icon tiles, filterable by category. */
export default function Toolbox() {
  const [tab, setTab] = useState(ALL);
  const items =
    tab === ALL
      ? groups.flatMap((g) => profile.skills[g].map((s) => ({ ...s, g })))
      : profile.skills[tab].map((s) => ({ ...s, g: tab }));

  return (
    <>
      <Reveal className="filters" role="tablist" aria-label="Skill categories">
        {[ALL, ...groups].map((g) => (
          <button key={g} role="tab" aria-selected={tab === g} className={`chip ${tab === g ? "active" : ""}`} onClick={() => setTab(g)}>
            {g}
          </button>
        ))}
      </Reveal>
      <motion.div layout className="toolbox">
        <AnimatePresence mode="popLayout">
          {items.map((s, i) => (
            <motion.div
              layout
              key={`${s.g}-${s.name}`}
              className="tool"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.25, delay: Math.min(i, 20) * 0.015 }}
            >
              <span className="tool-icon">
                {s.icon ? <img src={`/icons/${s.icon}`} alt="" loading="lazy" /> : <span className="tool-mono">{s.name.slice(0, 2)}</span>}
              </span>
              <span className="tool-name">{s.name}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
