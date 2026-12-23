/**
 * RunUI — Lightweight Firm-Wide UI Helper Library
 * Zero-dependency companion to run-ui.css
 */
(function (global) {
  'use strict';

  function ensureToastWrap() {
    let wrap = document.querySelector('.rui-toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'rui-toast-wrap';
      document.body.appendChild(wrap);
    }
    return wrap;
  }

  function toast(message, durationMs) {
    const wrap = ensureToastWrap();
    const el = document.createElement('div');
    el.className = 'rui-toast';
    el.textContent = message;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), durationMs || 3000);
  }

  function filterGrid({ inputSelector, filterSelector, cardSelector, attrCategory = 'data-category' }) {
    const input = document.querySelector(inputSelector);
    const buttons = document.querySelectorAll(filterSelector);
    const cards = document.querySelectorAll(cardSelector);
    let activeCategory = 'all';

    function apply() {
      const q = (input ? input.value : '').trim().toLowerCase();
      cards.forEach((card) => {
        const cat = (card.getAttribute(attrCategory) || '').toLowerCase();
        const text = card.textContent.toLowerCase();
        const matchCat = activeCategory === 'all' || cat === activeCategory;
        const matchQuery = !q || text.includes(q);
        card.style.display = matchCat && matchQuery ? '' : 'none';
      });
    }

    if (input) input.addEventListener('input', apply);
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = (btn.getAttribute('data-filter') || 'all').toLowerCase();
        apply();
      });
    });
  }

  function openModal(selector) {
    const el = document.querySelector(selector);
    if (el) el.classList.add('open');
  }

  function closeModal(selector) {
    const el = document.querySelector(selector);
    if (el) el.classList.remove('open');
  }

  function initTabs(containerSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return;
    const tabs = container.querySelectorAll('.rui-tab');
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.getAttribute('data-tab');
        if (target) {
          container.parentElement.querySelectorAll('[data-tab-panel]').forEach((p) => {
            p.style.display = p.getAttribute('data-tab-panel') === target ? '' : 'none';
          });
        }
      });
    });
  }

  async function copy(text) {
    await navigator.clipboard.writeText(text);
    toast('Copied to clipboard');
  }

  function paginate(items, page, pageSize) {
    const total = items.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const current = Math.min(Math.max(1, page || 1), totalPages);
    const start = (current - 1) * pageSize;
    return {
      items: items.slice(start, start + pageSize),
      page: current,
      pageSize,
      total,
      totalPages,
      startIndex: total === 0 ? 0 : start + 1,
      endIndex: Math.min(start + pageSize, total),
    };
  }

  function renderPagination(containerSelector, meta, onPageChange) {
    const el = typeof containerSelector === 'string' ? document.querySelector(containerSelector) : containerSelector;
    if (!el) return;
    const pages = [];
    const maxBtns = 5;
    let s = Math.max(1, meta.page - 2);
    let e = Math.min(meta.totalPages, s + maxBtns - 1);
    s = Math.max(1, e - maxBtns + 1);
    for (let i = s; i <= e; i++) pages.push(i);

    el.innerHTML = '';
    const info = document.createElement('div');
    info.textContent = meta.total === 0
      ? 'Showing 0 items'
      : `Showing ${meta.startIndex}-${meta.endIndex} of ${meta.total}`;
    const ctrls = document.createElement('div');
    ctrls.className = 'rui-page-controls';

    const mkBtn = (label, p, disabled, active) => {
      const b = document.createElement('button');
      b.className = 'rui-page-btn' + (active ? ' active' : '');
      b.textContent = label;
      b.disabled = disabled;
      b.onclick = () => onPageChange(p);
      return b;
    };
    ctrls.appendChild(mkBtn('Prev', meta.page - 1, meta.page <= 1, false));
    pages.forEach(p => ctrls.appendChild(mkBtn(String(p), p, false, p === meta.page)));
    ctrls.appendChild(mkBtn('Next', meta.page + 1, meta.page >= meta.totalPages, false));

    el.appendChild(info);
    el.appendChild(ctrls);
  }


  async function hydrateUserBadges() {
    const badges = Array.from(document.querySelectorAll('[data-rui-user-badge], .rui-user-badge'));
    if (!badges.length) return;
    let info = null;
    try {
      const r = await fetch('https://auth.rohan.run.place/api/whoami', { credentials: 'include' });
      if (r.ok) {
        const d = await r.json();
        if (d && d.badge) info = d.badge;
      }
    } catch (_) {}
    if (!info) {
      try {
        const r2 = await fetch('/api/me');
        if (r2.ok) {
          const d2 = await r2.json();
          if (d2 && (d2.user || d2.full_name)) info = d2;
        }
      } catch (_) {}
    }
    if (!info) return;

    const fullName = info.full_name || info.user || '';
    const roleText = info.role || (Array.isArray(info.groups) ? info.groups.slice(0, 3).join(' · ') : '');
    const avatarUrl = info.avatar_url || 'https://auth.rohan.run.place/whoami/avatar';
    const whoamiUrl = info.whoami_url || 'https://auth.rohan.run.place/whoami';

    badges.forEach((el) => {
      if (el.hasAttribute('data-rui-manual')) return;
      if (el.tagName === 'A') {
        el.href = whoamiUrl;
      } else {
        el.style.cursor = 'pointer';
        el.onclick = () => { window.location.href = whoamiUrl; };
      }
      el.title = `${info.email || info.user || ''} — Click to open Identity & Security (WhoAmI)`;

      let av = el.querySelector('img.rui-avatar-img, .rui-avatar');
      if (av && av.tagName !== 'IMG') {
        const img = document.createElement('img');
        if (av.id) img.id = av.id;
        img.className = 'rui-avatar-img';
        img.alt = fullName;
        img.src = avatarUrl;
        av.replaceWith(img);
      } else if (av && av.tagName === 'IMG') {
        if (!av.src || av.src.includes('local-admin') || av.src.includes('whoami/avatar')) av.src = avatarUrl;
        av.alt = fullName;
      }
      const nm = el.querySelector('.rui-user-name');
      const rl = el.querySelector('.rui-user-role');
      if (nm && fullName) nm.textContent = fullName;
      if (rl && roleText) rl.textContent = roleText;
    });
  }


  function _readThemeCookie() {
    try {
      const m = document.cookie.match(/(?:^|;\s*)rui_theme=(dark|light)(?:;|$)/);
      return m ? m[1] : null;
    } catch (_) { return null; }
  }

  function _writeThemeCookie(theme) {
    try {
      const host = (location && location.hostname) || '';
      const dom = host.endsWith('.rohan.run.place') || host === 'rohan.run.place' ? '; Domain=.rohan.run.place' : '';
      const sec = (location && location.protocol === 'https:') ? '; Secure' : '';
      document.cookie = `rui_theme=${theme}; Path=/; Max-Age=31536000; SameSite=Lax${dom}${sec}`;
    } catch (_) {}
  }

  function getTheme() {
    try {
      const ck = _readThemeCookie();
      if (ck === 'dark' || ck === 'light') return ck;
      const saved = localStorage.getItem('rui-theme');
      if (saved === 'dark' || saved === 'light') return saved;
      const attr = document.documentElement.getAttribute('data-theme');
      if (attr === 'dark' || attr === 'light') return attr;
      return (global.matchMedia && global.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
    } catch (_) {
      return 'light';
    }
  }

  function _syncThemeButtons(theme) {
    const isDark = theme === 'dark';
    document.querySelectorAll('[data-rui-theme-toggle]').forEach((btn) => {
      btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      btn.setAttribute('title', isDark ? 'Switch to Light theme (all apps)' : 'Switch to Matte Black theme (all apps)');
      const icon = btn.querySelector('[data-rui-theme-icon]');
      const lbl = btn.querySelector('[data-rui-theme-label]');
      if (icon) {
        icon.innerHTML = isDark
          ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'
          : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
      }
      if (lbl) lbl.textContent = isDark ? 'Light' : 'Dark';
    });
  }

  function _autoMountThemeToggle() {
    if (typeof document === 'undefined' || !document.body) return;
    if (document.querySelector('[data-rui-theme-toggle], #theme-toggle, #themeBtn')) return;
    if (typeof global.toggleTheme === 'function') return;
    try { if (global.self !== global.top) return; } catch (_) { return; }

    const slot = document.querySelector('.rui-nav-actions, .nav-right, .rui-navbar > div:last-child');
    if (!slot) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'rui-theme-toggle';
    btn.setAttribute('data-rui-theme-toggle', '');
    btn.setAttribute('aria-label', 'Toggle Light / Matte Black theme');
    btn.innerHTML = '<svg data-rui-theme-icon width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"></svg><span data-rui-theme-label>Dark</span>';
    const badge = slot.querySelector('.rui-user-badge');
    if (badge) slot.insertBefore(btn, badge);
    else slot.appendChild(btn);
  }

  function setTheme(theme) {
    const next = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('rui-theme', next); } catch (_) {}
    _writeThemeCookie(next);
    _syncThemeButtons(next);
    try { global.dispatchEvent(new CustomEvent('rui-theme-change', { detail: { theme: next } })); } catch (_) {}
    return next;
  }

  function toggleTheme() {
    return setTheme(getTheme() === 'dark' ? 'light' : 'dark');
  }

  function initTheme() {
    const t = getTheme();
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('rui-theme', t); } catch (_) {}
    _autoMountThemeToggle();
    document.querySelectorAll('[data-rui-theme-toggle]').forEach((btn) => {
      if (btn.__ruiThemeWired) return;
      btn.__ruiThemeWired = true;
      btn.addEventListener('click', toggleTheme);
    });
    _syncThemeButtons(t);
    return t;
  }

  // Apply immediately before DOMContentLoaded to minimize flash
  try { document.documentElement.setAttribute('data-theme', getTheme()); } catch (_) {}

  if (typeof document !== 'undefined') {
    const onReady = () => { initTheme(); hydrateUserBadges(); };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', onReady);
    } else {
      onReady();
    }
  }

  global.RunUI = { toast, filterGrid, openModal, closeModal, initTabs, copy, paginate, renderPagination, hydrateUserBadges, getTheme, setTheme, toggleTheme, initTheme };
})(window);
