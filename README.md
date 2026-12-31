# RunUI

**RunUI** is the firm-wide enterprise UI framework for `rohan.run.place` internal web applications, inheriting the exact light theme, royal-blue accents (`#2563eb`), `Plus Jakarta Sans` typography, and component patterns from the Auth portal, 2FA Settings, and MyApps launcher.

## Usage

```html
<link rel="stylesheet" href="https://ui.rohan.run.place/run-ui.css">
<script src="https://ui.rohan.run.place/run-ui.js" defer></script>
```

*(Also available via jsDelivr CDN: `https://cdn.jsdelivr.net/gh/r04nx/run-ui@main/run-ui.css`)*

## Documentation
- **Live Component Gallery:** https://ui.rohan.run.place/
- **Agent-Readable Guide:** https://ui.rohan.run.place/AGENT_GUIDE.md & https://ui.rohan.run.place/llms.txt
- **Design Tokens:** https://ui.rohan.run.place/tokens.json

## Prompting an AI Agent

> "Build the UI using **RunUI** (`https://ui.rohan.run.place/AGENT_GUIDE.md`). Include `https://ui.rohan.run.place/run-ui.css` and `https://ui.rohan.run.place/run-ui.js`, and strictly follow the `rui-*` components and `--rui-*` light royal-blue design tokens."

## Design Principle: Icon-First Actions
Prefer horizontal borderless icon buttons (`.rui-icon-actions` + `.rui-icon-btn`) with `title` / `aria-label` tooltips instead of text-labeled buttons in table rows, toolbars, modal headers, and navbars.

## Control-Plane Layout Standard (`AGENT_GUIDE.md` §6)
Use `.rui-navbar.rui-navbar-brand` with a right-aligned LLDAP `.rui-user-badge` (avatar, First Last, live LDAP-derived role below), consistent firm service logos, hardware server cards, left `.rui-sidebar`, and a large centered inspection modal (`94vw` / `max-width: 1400px`, `88vh`) for detailed drilldowns (`db.rohan.run.place`, `ai.rohan.run.place`).

## Matte Black / Space Dark Theme (`v1.1+`)
RunUI supports both crisp **Light** (`#f8fafc` / `#ffffff`) and canonical **Matte Black / Space Dark** (`#050507` / `#0c0c10` / `#141419`, no navy tint) via `html[data-theme="dark"]` and `RunUI.toggleTheme()`. Add a button with `data-rui-theme-toggle` to wire persistence (`localStorage['rui-theme']`). See [`AGENT_GUIDE.md` §7–§8](./AGENT_GUIDE.md) for the full token table and high-density console layout rules.

**v1.2.1 (contrast):** explicit `--rui-placeholder` (≥4.5:1 vs input bg in both themes), brighter `--rui-text-muted`/`--rui-text-subtle`, distinct `--rui-input-bg`/`--rui-input-border`, and stronger `--rui-control-border` outlines for unchecked checkbox/radio/switch.

## Package (Wave 0)
`@firm/run-ui` React+Vite+TS package: `src/tokens.ts` (from tokens.json),
`src/theme.ts` (mirrors run-ui.js theme logic), `src/components.tsx`
(Button/Card/Badge/Navbar/SidebarLink emitting exact `rui-*` classes).
Root `run-ui.css`/`run-ui.js`/`index.html` remain the served assets at
ui.rohan.run.place, unchanged. CI: lint/typecheck/test/build/secret scan.
Build: `npm run build` -> `dist/` (ESM + types). Rollback: revert package
commit; served assets were not modified.
