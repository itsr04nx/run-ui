# RunUI — Agent Implementation Guide

> Machine-readable specification for AI coding agents building custom web apps for the `rohan.run.place` firm ecosystem.

## 1. Mandatory CDN / Host Imports

Always include **RunUI** in `<head>` and before `</body>`:

```html
<link rel="stylesheet" href="https://ui.rohan.run.place/run-ui.css">
<script src="https://ui.rohan.run.place/run-ui.js" defer></script>
```

*(Fallback jsDelivr CDN: `https://cdn.jsdelivr.net/gh/r04nx/run-ui@main/run-ui.css`)*

## 2. Hard Design Rules (Do Not Violate)

1. **Dual Theme Standard — Light & Matte Black (Space Dark):** Light theme uses `#f8fafc` (`--rui-bg`) / `#ffffff` (`--rui-surface`) / `#e2e8f0` (`--rui-border`). When dark mode is supported or requested, **always use RunUI's canonical Matte Black / Space Dark palette** (`html[data-theme="dark"]`) — **never** navy/blue-slate darks (`#0b0f17`, `#0f172a`, `#141b27`).
2. **Royal Blue Primary Accent:** Always use `#2563eb` (`--rui-primary`) and `#1d4ed8` (`--rui-primary-hover`).
3. **Typography:** `Plus Jakarta Sans` / `Inter` (loaded automatically by `run-ui.css`).
4. **Border Radius:** `6px`–`8px` (`--rui-radius` / `--rui-radius-lg`) for cards, inputs, buttons, and app tiles; `9999px` for status pills (`.rui-badge`).
5. **Tech, Service & Company Logos (Favicon Rule):**
   - **Internal services** (`*.rohan.run.place`): use the service's own internal favicon/icon (e.g., `https://auth.rohan.run.place/portal/icons/opencode.png` or `https://<service>.rohan.run.place/favicon.ico`).
   - **External services / companies / tech**: use Google's free gstatic favicon service:
     `https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://<domain>&size=128`
   - **Styling:** Render logos inside `.rui-app-icon` or with `.rui-logo` — **no borders, no background box, and a bit larger (`46px`–`56px`)**.
6. **No Custom CSS Frameworks Needed:** Use `.rui-*` classes directly. If you add custom styles, reference `var(--rui-*)` CSS variables only.
7. **Prefer Icon-Only Action Buttons Over Text-Labeled Buttons:**
   - For table row actions (`Logs`, `Run Now`, `Pause`, `Resume`, `Edit`, `Delete`), card header toolbars, modal close (`✕`), and secondary navbar actions (`Status`, `Portal`, `Refresh`, `Settings`), **use compact horizontal icon buttons (`.rui-icon-btn` inside `.rui-icon-actions`) instead of text-labeled buttons**.
   - `.rui-icon-btn` has **no background box and no border** at rest, lays out horizontally (`gap: 4px`), renders a crisp `16x16` inline SVG icon (always include explicit `width="16" height="16"` attributes on `<svg>` so icons never collapse), and MUST include both `title="..."` and `aria-label="..."` for hover tooltips and accessibility.
   - Use semantic color variants only on hover/accent: `.rui-icon-btn-primary` (run/launch), `.rui-icon-btn-success` (resume/enable), `.rui-icon-btn-danger` (pause/delete), and `.rui-icon-btn-nav` (inside `.rui-navbar-brand`).
   - Reserve full text-labeled `.rui-btn` buttons strictly for primary form submissions or major modal CTAs.
   ```html
   <div class="rui-icon-actions">
     <button class="rui-icon-btn" title="View Logs" aria-label="View Logs">...</button>
     <button class="rui-icon-btn rui-icon-btn-primary" title="Run Now" aria-label="Run Now">...</button>
     <button class="rui-icon-btn rui-icon-btn-danger" title="Pause" aria-label="Pause">...</button>
   </div>
   ```


## 3. Canonical Page Templates

### A. Portal / App Launcher / Dashboard Page (MyApps Style)

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>App Title — Firm Portal</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/r04nx/run-ui@main/run-ui.css">
</head>
<body>
  <header class="rui-navbar">
    <a class="rui-brand" href="/">
      <div class="rui-brand-logo">R</div>
      <div>
        <h1 class="rui-brand-title">Service Name</h1>
        <p class="rui-brand-sub"><span class="rui-dot rui-dot-success"></span> Online</p>
      </div>
    </a>
    <div class="rui-nav-actions">
      <div class="rui-user-badge">
        <div class="rui-avatar">R</div>
        <div>
          <div class="rui-user-name">rohan</div>
          <div class="rui-user-role">Admin</div>
        </div>
      </div>
      <a class="rui-icon-btn" href="https://auth.rohan.run.place/settings" title="Settings" aria-label="Settings"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></a>
    </div>
  </header>

  <main class="rui-container">
    <div class="rui-controls">
      <div class="rui-search-box">
        <input class="rui-input" id="searchInput" type="search" placeholder="Search...">
      </div>
      <div class="rui-filter-group">
        <button class="rui-filter-btn active" data-filter="all">All</button>
        <button class="rui-filter-btn" data-filter="infra">Infra</button>
      </div>
    </div>

    <div class="rui-app-grid">
      <a class="rui-app-card" data-category="infra" href="#">
        <div class="rui-app-icon">⚡</div>
        <div class="rui-app-meta">
          <h3 class="rui-app-title">App Name</h3>
          <p class="rui-app-desc">Short one-line description.</p>
        </div>
      </a>
    </div>
  </main>

  <script src="https://cdn.jsdelivr.net/gh/r04nx/run-ui@main/run-ui.js"></script>
  <script>
    RunUI.filterGrid({
      inputSelector: '#searchInput',
      filterSelector: '.rui-filter-btn',
      cardSelector: '.rui-app-card'
    });
  </script>
</body>
</html>
```

### B. Settings / Admin Shell (2FA Settings Style)

Use `.rui-navbar.rui-navbar-brand` (Royal Blue `#2563eb` top bar) + `.rui-shell` (`.rui-sidebar` + `.rui-card` main area).

### C. Auth / Login Split-Screen Card

Use `.rui-auth-shell` -> `.rui-auth-card` -> `.rui-auth-hero` (left blue gradient) + `.rui-auth-form` (right clean white form).

## 4. Key CSS Classes Reference

- **Navbars:** `.rui-navbar`, `.rui-navbar-brand`, `.rui-brand`, `.rui-brand-logo`, `.rui-nav-actions`, `.rui-user-badge`, `.rui-avatar`
- **Containers:** `.rui-container`, `.rui-shell`, `.rui-sidebar`, `.rui-nav-item` (`.active`)
- **Cards & Grids:** `.rui-card`, `.rui-card-header`, `.rui-card-title`, `.rui-card-subtitle`, `.rui-app-grid`, `.rui-app-card`, `.rui-app-icon`
- **Buttons & Icon Actions:** `.rui-icon-actions`, `.rui-icon-btn` (`-primary`, `-success`, `-danger`, `-nav`) *(preferred for tables, toolbars & navbars)*; `.rui-btn`, `.rui-btn-primary`, `.rui-btn-secondary`, `.rui-btn-danger`, `.rui-btn-sm`, `.rui-btn-lg`
- **Forms:** `.rui-field`, `.rui-label`, `.rui-input`, `.rui-select`, `.rui-textarea`, `.rui-search-box`, `.rui-filter-group`, `.rui-filter-btn`
- **Feedback & Data:** `.rui-badge` (`-primary`, `-success`, `-danger`, `-warning`, `-neutral`), `.rui-dot`, `.rui-alert` (`-info`, `-success`, `-danger`, `-warning`), `.rui-table-wrap`, `.rui-table`
- **JS Helpers:** `RunUI.toast(msg)`, `RunUI.filterGrid(opts)`, `RunUI.copy(text)`

## 5. Pagination, List Filtering & Clickable Cards (More Info Modal)

- **Pagination Bar (`.rui-pagination`):**
  Always paginate tables and card grids exceeding 10–12 items using `.rui-pagination`, `.rui-page-controls`, and `.rui-page-btn`, or via `RunUI.paginate(items, page, pageSize)` and `RunUI.renderPagination('#pager', meta, onChange)`.
- **Filter Controls (`.rui-controls`):**
  Pair `.rui-search-box` with `.rui-select` dropdowns (e.g. provider/status) and `.rui-filter-group` pills (`.rui-filter-btn`). Reset `page = 1` whenever any filter changes.
- **Clickable Cards with Detail Modal (`.rui-clickable-card` + `.rui-modal-backdrop`):**
  Render one `.rui-app-card.rui-clickable-card` per entity (with `.rui-app-icon` favicon/logo, concise metadata, and `.rui-badge` status pill). Clicking a card opens `.rui-modal-backdrop.open` containing `.rui-modal.rui-modal-lg` with full diagnostics and `.rui-icon-btn` / `.rui-btn` actions.

## 6. Full-Width Control Plane Pattern (AI Gateway & DB Explorer Standard)

For infrastructure consoles, multi-node explorers, and admin portals (reference implementations: **`https://db.rohan.run.place/`** and **`https://ai.rohan.run.place/`**), use this full-width responsive RunUI pattern:

1. **Branded Navbar + Peer Service Switcher + Dynamic LLDAP User Badge (Right-Aligned):**
   - Left: `.rui-brand` with crisp custom `/favicon.svg` + title + live status dot (`.rui-dot.rui-dot-success`).
   - Right (`.rui-nav-actions`):
     - Refresh / scan `.rui-icon-btn.rui-icon-btn-nav`.
     - Consistent peer service icons (`AI Gateway`, `Paperclip`, `Scheduled Jobs`, `System Status`, `Portal`) rendered cleanly without borders/boxes (`.dbx-nav-svc`).
     - Far-right **`.rui-user-badge`** populated dynamically from LLDAP (`/api/me` + `/api/avatar/<user_id>` — **never hardcode user names or roles**):
       - Circular/rounded LLDAP JPEG avatar (with SVG initials fallback)
       - **First Name + Last Name** (`.rui-user-name`)
       - **Role** (`.rui-user-role`) in small muted text directly below the name, read live from LLDAP `role` user attribute (with `persona` / group fallback if unset).
     - **Clickable Canonical Widget (`data-rui-user-badge`)**: Use `<a class="rui-user-badge" href="https://auth.rohan.run.place/whoami" data-rui-user-badge>` and load `https://ui.rohan.run.place/run-ui.js`. `RunUI.hydrateUserBadges()` automatically populates the user's LLDAP avatar, First+Last name, dynamic LDAP role, and WhoAmI link across every `*.rohan.run.place` service.
2. **KPI Strip + Clickable Server / Node Cards:**
   - Top 4-column `.dbx-kpis` metric row (`2-col` tablet, `1-col` mobile).
   - Interactive hardware server cards using distinct architecture SVG icons (`server-arm.svg` for `aarch64`, `server-x86.svg` for `x86_64`), live online dot, Tailscale IP, RAM/disk telemetry, and click-to-filter integration.
3. **Full-Width Shell (`.dbx-shell`: `.rui-sidebar` + Fluid Table):**
   - Sticky left `.rui-sidebar` (`225px`, collapses cleanly on `< 1120px`) with Control Plane views, node filters, and consistent service links (`/icons/*`).
   - Wide searchable, filterable, sortable, paginated `.rui-table-wrap` using canonical service logos (`32x32` with no border/box) and compact `.rui-icon-actions`.
4. **Big Centered Inspection Modal (`.rui-modal-backdrop` -> `.dbx-modal-lg`):**
   - **Never** dump large inspection panes below long tables. Clicking any row or `.rui-icon-btn` opens a large centered modal (`width: 94vw; max-width: 1400px; height: 88vh`, mobile `98vw` / `93vh`) with fixed tabbed header (`Files & Health`, `Schema & Data`, `Command Console`) and independently scrollable body/split panes (`Esc` + backdrop click to close).

## 7. Matte Black / Space Dark Theme Standard (`v1.1+`)

Whenever a `*.rohan.run.place` app offers dark mode, inherit RunUI's **Matte Black / Space Dark** tokens directly via `html[data-theme="dark"]` (never hardcode navy/slate backgrounds like `#0b1120` or `#111827`):

| Token | Light (`data-theme="light"`) | Matte Black / Space Dark (`data-theme="dark"`) |
|---|---|---|
| `--rui-bg` | `#f8fafc` | `#050507` |
| `--rui-surface` | `#ffffff` | `#0c0c10` |
| `--rui-surface-subtle` | `#f1f5f9` | `#141419` |
| `--rui-surface-hover` | `#f1f5f9` | `#1b1b22` |
| `--rui-code-bg` | `#f1f5f9` | `#09090c` |
| `--rui-border` | `#e2e8f0` | `#22222c` |
| `--rui-border-hover` | `#b6c2d4` | `#3a3a4a` |
| `--rui-text` | `#0f172a` | `#f4f4f6` |
| `--rui-text-secondary` | `#475569` | `#c2c2cc` |
| `--rui-text-muted` | `#54657c` | `#9a9aa8` |
| `--rui-text-subtle` | `#6b7c93` | `#82828f` |
| `--rui-placeholder` | `#5f7189` | `#9a9aa8` |
| `--rui-input-bg` | `#ffffff` | `#141419` |
| `--rui-input-border` | `#a8b8cc` | `#46465a` |
| `--rui-control-border` | `#8fa1b8` | `#55556a` |
| `--rui-primary` | `#2563eb` | `#3b82f6` |
| `--rui-success` | `#16a34a` | `#4ade80` |
| `--rui-danger` | `#dc2626` | `#f87171` |

### Zero-FOUC Bootstrap + Toggle Button

Put this tiny script in `<head>` right after `run-ui.css`:

```html
<script>
(function(){
  try {
    var s = localStorage.getItem('rui-theme');
    var t = (s === 'dark' || s === 'light') ? s
      : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', t);
  } catch (e) {}
})();
</script>
```

Drop a theme button anywhere in the navbar — `run-ui.js` (`RunUI.initTheme()`) auto-wires click handling, icon/label sync, and `localStorage` persistence (`rui-theme`):

```html
<button type="button" class="rui-theme-toggle" data-rui-theme-toggle>
  <svg data-rui-theme-icon width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"></svg>
  <span data-rui-theme-label>Dark</span>
</button>
```

## 8. High-Density Data Console Layout Standard

For directory, registry, and ops dashboards (like `goto.rohan.run.place`, `db.rohan.run.place`, `jobs.rohan.run.place`), maximize above-the-fold data:

- **Wide container (`.rui-container-wide`)**: `max-width: 1440px`, tight `14px 20px` padding.
- **Single compact header strip (`.rui-compact-head`)**: keep page title, inline status pills (`.rui-kpi-inline`), and primary CTA on **one** row — avoid tall multi-card KPI banners above tables.
- **Unified toolbar**: combine search (`/` shortcut), category filter pills, live count, and quick tools (e.g. DNS lookup) into a single compact row above the table.
- **Compact rows (`.rui-table-compact`)**: `6px 12px` cell padding, monospace IDs/URLs truncated with `title` tooltips, single-line rows so **15–20+ records** are visible without scrolling.
- **Icon-first row actions**: borderless SVG icon buttons with `title`/`aria-label` tooltips and inline state feedback (e.g., checkmark on copy, toast instead of `alert()`).

## 9. Firm-Wide Global Theme Sync (`v1.2+`)

All `*.rohan.run.place` applications share **one** theme choice automatically:

- **Cookie**: `rui_theme=light|dark; Domain=.rohan.run.place; Path=/; Max-Age=31536000; SameSite=Lax; Secure`
- **Local fallback**: `localStorage['rui-theme']`
- **CSS aliases**: `--firm-bg`, `--firm-surface`, `--firm-surface-subtle`, `--firm-surface-hover`, `--firm-border`, `--firm-text`, `--firm-text-muted`, `--firm-primary`, `--firm-code-bg` all map straight to `--rui-*`.
- **Auto toggle**: `run-ui.js` automatically mounts a `.rui-theme-toggle` button inside `.rui-nav-actions` / `.nav-right` if the page doesn't provide its own `[data-rui-theme-toggle]`, and fires a `rui-theme-change` CustomEvent whenever toggled.
- **CDN cache-bust**: reference `https://ui.rohan.run.place/run-ui.css?v=20261221_global` and `https://ui.rohan.run.place/run-ui.js?v=20261221_global`.
