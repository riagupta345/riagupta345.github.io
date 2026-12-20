# riagupta345.github.io

Personal site of Ria Gupta, live at **https://riagupta345.github.io**.

Built with React 18, TypeScript, Vite, React Router and Framer Motion. Deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Editing content

All text lives in typed data files, so most updates never touch a component:

| File | What it holds |
| --- | --- |
| `src/data/profile.ts` | Name, tagline, about, stats, skills, education, honors, links |
| `src/data/experience.ts` | Jobs shown on the Experience page |
| `src/data/projects.ts` | Projects (each gets its own `/projects/<slug>` page) and the archive list |

Skills are grouped in `profile.skills`; each entry can point to an icon in `public/icons/`. The same list feeds the Skills page, the Home toolbox and the terminal's `skills` command.

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
```

## Features

- Interactive terminal in the hero; press `` ` `` to focus it
  - Commands: `help`, `whoami`, `projects`, `open <n>`, `skills`, `cd <page>`, `ls [-lrth]`, `cat`, `history`, `theme`, …
  - Tab completion for commands, files, folders and pages; ↑/↓ history
  - Shell shortcuts: Ctrl+C cancel, Ctrl+L clear, Ctrl+U/W/K edit, Ctrl+A/E move, Ctrl+P/N history
- Skills page: grouped toolbox with icons, also shown on Home
- ⌘K / Ctrl+K command palette to jump to any page, project or action
- Animated network-graph background, page transitions, scroll reveals and count-up stats
- Procedural, animated SVG illustrations for every project
- Light/dark theme (remembers your choice), responsive down to small phones, honours reduced-motion
