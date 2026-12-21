import { forwardRef, useEffect, useImperativeHandle, useRef, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { profile } from "../data/profile";
import { experience } from "../data/experience";
import { projects } from "../data/projects";
import { prefersReducedMotion, getTheme, setTheme } from "../hooks/hooks";

type Line = { id: number; node: ReactNode; cls?: string };
export type TerminalHandle = { focus: () => void };

const Prompt = () => (
  <span className="prompt">
    ➜ <span className="cwd">~</span>
  </span>
);

const ROUTES: Record<string, string> = {
  home: "/",
  experience: "/experience",
  projects: "/projects",
  skills: "/skills",
  about: "/about",
};

const FILES = ["resume.pdf", "fun-fact.txt"];

// Fake metadata for `ls -l`; t orders entries for -t (bigger = newer).
const LS_LONG = [
  { name: "about/", mode: "drwxr-xr-x", bytes: 4096, date: "Dec 19 09:12", t: 5 },
  { name: "experience/", mode: "drwxr-xr-x", bytes: 4096, date: "Dec 19 09:30", t: 6 },
  { name: "fun-fact.txt", mode: "-rw-r--r--", bytes: 74, date: "Dec 18 23:59", t: 3 },
  { name: "projects/", mode: "drwxr-xr-x", bytes: 4096, date: "Dec 15  2022", t: 1 },
  { name: "resume.pdf", mode: "-r--r--r--", bytes: 145408, date: "Dec 19 08:45", t: 4 },
];

const Terminal = forwardRef<TerminalHandle>(function Terminal(_, ref) {
  const [lines, setLines] = useState<Line[]>([]);
  const [input, setInput] = useState("");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const hist = useRef<string[]>([]);
  const hi = useRef(0);
  const nextId = useRef(0);
  const navigate = useNavigate();

  useImperativeHandle(ref, () => ({ focus: () => inputRef.current?.focus({ preventScroll: true }) }));

  const print = (node: ReactNode, cls?: string) =>
    setLines((l) => [...l, { id: nextId.current++, node, cls }]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  const commands: Record<string, (...args: string[]) => void> = {
    help: () =>
      print(
        <>
          <span className="t-acc">available commands</span>
          {[
            ["whoami", "who is ria?"],
            ["experience", "where I've worked"],
            ["projects", "things I've built"],
            ["open <n>", "open project n"],
            ["skills", "my toolbox"],
            ["education", "degrees & GPA"],
            ["stats", "numbers I'm proud of"],
            ["contact", "get in touch"],
            ["resume", "view my résumé"],
            ["cd <page>", "go to home | experience | projects | skills | about"],
            ["theme", "toggle light / dark"],
            ["clear", "clear the screen (or ctrl+l)"],
            ["history", "commands you've run"],
          ].map(([c, d]) => (
            <div key={c}>
              {"  "}
              <span className="t-pink">{c.padEnd(12)}</span> {d}
            </div>
          ))}
          <div className="t-mut">  tab completes · ↑/↓ history · ctrl+c cancels · ctrl+l clears</div>
        </>
      ),
    whoami: () =>
      print(
        <>
          <span className="t-acc">Ria Gupta</span>: backend software engineer @ Bloomberg.{"\n"}6 yrs of distributed systems,
          streaming pipelines & low-latency services.{"\n"}MS in Computer Science @ Columbia · ex-Salesforce · ex-Samsung Research.{"\n"}
          <span className="t-mut">NYC-based · open to the Bay Area.</span>
        </>
      ),
    experience: () =>
      experience.forEach((j) =>
        print(
          <>
            <span className="t-acc">{j.company.padEnd(20)}</span>
            <span className="t-mut">{j.dates}</span>
            {"\n  "}
            {j.role}
          </>
        )
      ),
    projects: () => {
      projects.forEach((p, i) =>
        print(
          <>
            <span className="t-vio">[{i + 1}]</span> {p.title} <span className="t-mut">({p.dates})</span>
          </>
        )
      );
      print(<span className="t-mut">tip: open 1</span>);
    },
    open: (n) => {
      const p = projects[Number(n) - 1];
      if (!p) return print(<span className="t-mut">usage: open 1–{projects.length}</span>);
      print(<span className="t-mut">→ opening {p.slug}</span>);
      navigate(`/projects/${p.slug}`);
    },
    skills: () =>
      Object.entries(profile.skills).forEach(([g, l]) =>
        print(
          <>
            <span className="t-pink">{g}</span>
            {"\n  "}
            {l.map((s) => s.name).join(" · ")}
          </>
        )
      ),
    education: () =>
      profile.education.forEach((e) =>
        print(
          <>
            <span className="t-acc">{e.school}</span>
            {"\n  "}
            {e.degree} · <span className="t-grn">{e.detail}</span>
          </>
        )
      ),
    stats: () =>
      profile.stats.forEach((s) =>
        print(
          <>
            {"  "}
            <span className="t-grn">{(s.prefix || "") + s.value.toLocaleString() + s.suffix}</span> {s.label}
          </>
        )
      ),
    contact: () =>
      print(
        <>
          {profile.emails.map((e) => (
            <div key={e}>
              email{"     "}
              <a className="t-link" href={`mailto:${e}`}>{e}</a>
            </div>
          ))}
          <div>
            linkedin{"  "}
            <a className="t-link" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
              linkedin.com/in/ria-gupta
            </a>
          </div>
          <div>
            github{"    "}
            <a className="t-link" href={profile.links.github} target="_blank" rel="noopener noreferrer">
              github.com/riagupta345
            </a>
          </div>
        </>
      ),
    resume: () => {
      print(<span className="t-mut">opening résumé…</span>);
      window.open(profile.links.resume, "_blank", "noopener");
    },
    cd: (page = "home") => {
      const to = ROUTES[page.replace(/^\/|\/$/g, "") || "home"];
      if (!to) return print(<span className="t-mut">cd: no such page: {page}</span>);
      navigate(to);
    },
    theme: () => {
      setTheme(getTheme() === "dark" ? "light" : "dark");
      print(<span className="t-mut">theme → {getTheme()}</span>);
    },
    ls: (...a) => {
      const dir = a.filter((x) => !x.startsWith("-"))[0]?.replace(/^\.?\/|\/$/g, "");
      if (dir === "projects") return print(<>{projects.map((pr, i) => <div key={pr.slug}><span className="t-mut">{i + 1}</span> {pr.title}</div>)}<span className="t-mut">try 'open 1'</span></>);
      if (dir === "experience") return commands.experience();
      if (dir === "about") return print(<span className="t-mut">about/ is a page, not a folder. try 'cd about'</span>);
      if (dir && FILES.includes(dir)) return print(dir);
      if (dir) return print(<span className="t-mut">ls: {dir}: no such file or directory</span>);
      const flags = a.filter((x) => x.startsWith("-")).join("");
      if (flags.includes("l")) {
        // Long listing: -h human sizes, -t newest first, -r reverse.
        let rows = LS_LONG.slice();
        if (flags.includes("t")) rows.sort((x, y) => y.t - x.t);
        if (flags.includes("r")) rows.reverse();
        const h = flags.includes("h");
        const size = (b: number) => (h ? (b >= 1024 ? (b / 1024).toFixed(b >= 10240 ? 0 : 1) + "K" : String(b)) : String(b)).padStart(h ? 5 : 7);
        return print(
          <>
            <div>total {h ? "152K" : "304"}</div>
            {rows.map((r) => (
              <div key={r.name}>
                <span className="t-mut">{r.mode}  1 ria  staff </span>{size(r.bytes)} <span className="t-mut">{r.date}</span>{" "}
                <span className={r.name.endsWith("/") ? "t-vio" : r.name === "fun-fact.txt" ? "t-pink" : ""}>{r.name}</span>
              </div>
            ))}
          </>
        );
      }
      return print(
        <>
          <span className="t-vio">experience/</span> <span className="t-vio">projects/</span>{" "}
          <span className="t-vio">about/</span> resume.pdf <span className="t-pink">fun-fact.txt</span>
        </>
      );
    },
    cat: (f) =>
      f === "fun-fact.txt"
        ? print(<span className="t-acc">🍰 will cut your p90 latency for a slice of cake. chocolate gets you p99.</span>)
        : f === "resume.pdf"
          ? commands.resume()
          : ["experience", "projects", "about"].includes((f || "").replace(/\/$/, ""))
            ? print(<span className="t-mut">cat: {f}: is a directory. try 'ls {f}'</span>)
            : print(<span className="t-mut">cat: {f || ""}: no such file. try 'cat fun-fact.txt'</span>),
    rm: (...a) => {
      const nuke = a.some((x) => /^-\w*[rf]/.test(x)) || a.some((x) => x === "*" || x === "/");
      print(
        nuke ? (
          <>
            <span className="t-red">rm: permission denied.</span> this portfolio is in prod and has 99.99% uptime to protect.
            <br />
            <span className="t-mut">incident report filed. on-call (me) has been paged 📟. try 'help' instead.</span>
          </>
        ) : (
          <span className="t-mut">rm: {a.join(" ") || "missing operand"}: nothing here is deletable. not even the bugs, I fixed those.</span>
        )
      );
    },
    sudo: (...a) =>
      a[0] === "rm" ? commands.rm(...a.slice(1)) :
      print(
        a.join(" ").includes("hire") ? (
          <>
            <span className="t-grn">✓ permission granted.</span> Ping me:{" "}
            <a className="t-link" href={`mailto:${profile.emails[0]}`}>{profile.emails[0]}</a>
          </>
        ) : (
          "nice try 😄 (hint: sudo hire ria)"
        )
      ),
    clear: () => setLines([]),
    exit: () => print(<span className="t-mut">there is no escape. but you can scroll ↓</span>),
    date: () => print(<span className="t-mut">{new Date().toString()}</span>),
    echo: (...a) => print(a.join(" ")),
    less: (f) => commands.cat(f),
    more: (f) => commands.cat(f),
    head: (f) => commands.cat(f),
    tail: (f) => commands.cat(f),
    vim: () => print(<span className="t-mut">opening vim… just kidding. nobody here knows how to exit it.</span>),
    pwd: () => print("/home/ria/portfolio"),
    history: () =>
      print(
        hist.current.length ? (
          <>{hist.current.map((h, i) => <div key={i}><span className="t-mut">{String(i + 1).padStart(4)}</span>  {h}</div>)}</>
        ) : (
          <span className="t-mut">no history yet</span>
        )
      ),
  };

  const run = (raw: string) => {
    const line = raw.trim();
    print(
      <>
        <Prompt /> <span className="t-cmd">{line}</span>
      </>
    );
    if (!line) return;
    hist.current.push(line);
    hi.current = hist.current.length;
    const [cmd, ...args] = line.split(/\s+/);
    const fn = commands[cmd.toLowerCase()];
    if (fn) fn(...args);
    else
      print(
        <span className="t-mut">
          zsh: command not found: {cmd}. Type <span className="t-pink">help</span>
        </span>
      );
  };

  // Boot: auto-type a couple of commands
  useEffect(() => {
    let cancelled = false;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      print(<span className="t-mut">Last login: {new Date().toDateString()} on ttys001</span>);
      for (const c of ["whoami", "ls"]) {
        await sleep(prefersReducedMotion() ? 0 : 600);
        if (cancelled || document.activeElement === inputRef.current) break;
        if (!prefersReducedMotion())
          for (let i = 1; i <= c.length; i++) {
            if (cancelled) return;
            setInput(c.slice(0, i));
            await sleep(70);
          }
        if (cancelled) return;
        setInput("");
        run(c);
      }
      if (!cancelled)
        print(
          <>
            {"\n"}
            <span className="t-intro">
              <span className="t-mut">Type</span> <span className="t-pink">help</span><span className="t-short t-mut">,</span>{" "}
              <span className="t-mut"><span className="t-long">to explore, or tap a command below ↓</span><span className="t-short">or tap a command ↓</span></span>
            </span>
          </>
        );
    })();
    return () => {
      cancelled = true;
      setLines([]);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Clicking a suggestion types the command out, then runs it.
  const typing = useRef(false);
  const suggest = async (c: string) => {
    if (typing.current) return;
    typing.current = true;
    if (!prefersReducedMotion())
      for (let i = 1; i <= c.length; i++) {
        setInput(c.slice(0, i));
        await new Promise((r) => setTimeout(r, 45));
      }
    setInput("");
    run(c);
    typing.current = false;
    inputRef.current?.focus({ preventScroll: true });
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Classic shell shortcuts (Ctrl, not Cmd, so copy/paste keep working on a Mac).
    if (e.ctrlKey && !e.metaKey && !e.altKey) {
      const el = e.currentTarget, k = e.key.toLowerCase();
      const pos = el.selectionStart ?? input.length;
      const at = (n: number) => requestAnimationFrame(() => el.setSelectionRange(n, n));
      if (k === "c") {
        // Leave Ctrl+C alone when text is selected, so it still copies on Windows/Linux.
        if (window.getSelection()?.toString() || el.selectionStart !== el.selectionEnd) return;
        e.preventDefault();
        print(<><Prompt /> <span className="t-cmd">{input}</span><span className="t-mut">^C</span></>);
        setInput(""); hi.current = hist.current.length; return;
      }
      const map: Record<string, () => void> = {
        l: () => setLines([]),                                                  // clear screen
        u: () => setInput(""),                                                  // kill line (zsh)
        k: () => setInput(input.slice(0, pos)),                                 // cut to line end
        a: () => at(0),                                                         // jump to start
        e: () => at(input.length),                                              // jump to end
        w: () => {                                                              // delete previous word
          const start = input.slice(0, pos).replace(/\S+\s*$/, "").length;
          setInput(input.slice(0, start) + input.slice(pos)); at(start);
        },
        p: () => onKey({ ...e, ctrlKey: false, key: "ArrowUp", preventDefault: () => {} }),   // previous command
        n: () => onKey({ ...e, ctrlKey: false, key: "ArrowDown", preventDefault: () => {} }), // next command
      };
      if (map[k]) { e.preventDefault(); map[k](); return; }
    }
    if (e.key === "Enter") {
      run(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (hi.current > 0) setInput(hist.current[--hi.current]);
    } else if (e.key === "ArrowDown") {
      if (hi.current < hist.current.length - 1) setInput(hist.current[++hi.current]);
      else {
        hi.current = hist.current.length;
        setInput("");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      // Complete the word under the cursor: a command first, then its argument.
      const parts = input.split(" ");
      const word = parts[parts.length - 1];
      let cmd = parts[0].toLowerCase();
      if (cmd === "sudo" && parts.length > 2) cmd = parts[1].toLowerCase();
      const DIRS = ["experience/", "projects/", "about/"];
      const pool =
        parts.length === 1 || (cmd === "sudo" && parts.length === 2) ? Object.keys(commands)
        : ["ls", "cat", "rm", "less", "more", "head", "tail", "vim"].includes(cmd) ? [...DIRS, ...FILES]
        : cmd === "cd" ? Object.keys(ROUTES)
        : cmd === "open" ? projects.map((_, i) => String(i + 1))
        : cmd === "sudo" ? ["hire"]
        : [];
      const m = pool.filter((k) => k.startsWith(word.toLowerCase()));
      if (!m.length) return;
      // Fill in as much as all matches share; list them when it's ambiguous.
      let common = m[0];
      for (const x of m) while (!x.startsWith(common)) common = common.slice(0, -1);
      const done = m.length === 1 ? common + (parts.length === 1 ? " " : "") : common;
      const next = [...parts.slice(0, -1), done].join(" ");
      setInput(next);
      const el = e.currentTarget;
      requestAnimationFrame(() => el.setSelectionRange(next.length, next.length));
      if (m.length > 1 && common === word)
        print(
          <>
            <Prompt /> <span className="t-cmd">{input}</span>
            {"\n"}
            <span className="t-mut">{m.join("  ")}</span>
          </>
        );
    }
  };

  return (
    <div className={`terminal ${focused ? "focused" : ""}`}>
      <div className="term-bar">
        <span className="dot r" />
        <span className="dot y" />
        <span className="dot g" />
        <span className="term-title">ria@portfolio: ~ (zsh)</span>
      </div>
      <div
        className="term-body"
        ref={bodyRef}
        onClick={() => {
          if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
        }}
      >
        {lines.map((l) => (
          <div key={l.id} className={`line ${l.cls || ""}`}>
            {l.node}
          </div>
        ))}
        <div className="term-input-line">
          <Prompt />
          <span className="term-field">
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKey}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            autoComplete="off"
            spellCheck={false}
            aria-label="Terminal input"
          />
          {/* Unfocused, the native caret is hidden: draw a blinking block cursor instead. */}
          {!focused && (
            <span className="term-ghost" aria-hidden="true">
              <span className="ghost-text">{input}</span>
              <span className="block-cursor" />
              {!input && <span className="ghost-hint">type a command…</span>}
            </span>
          )}
          </span>
        </div>
      </div>
      <div className="term-suggest" aria-label="Suggested commands">
        <span className="term-suggest-label">try</span>
        {["whoami", "projects", "skills", "contact", "help"].map((c) => (
          <button key={c} type="button" onClick={() => suggest(c)}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
});

export default Terminal;
