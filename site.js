/* ============================================================
   site.js — Shared JS: data loading, nav active state, lang toggle
   ============================================================ */

// ── Language state (persisted across pages) ──────────────────
const Lang = (() => {
  let _isUrdu = localStorage.getItem('lang') === 'ur';

  function isUrdu() { return _isUrdu; }

  function toggle() {
    _isUrdu = !_isUrdu;
    localStorage.setItem('lang', _isUrdu ? 'ur' : 'en');
    applyToPage();
  }

  function applyToPage() {
    document.body.classList.toggle('urdu', _isUrdu);
    document.documentElement.lang = _isUrdu ? 'ur' : 'en';
    // Update toggle button label
    const btn = document.getElementById('lang-toggle');
    if (btn) btn.textContent = _isUrdu ? '🇺🇸 English' : '🇵🇰 اردو';
  }

  return { isUrdu, toggle, applyToPage };
})();

// ── Data loading ──────────────────────────────────────────────
// Strategy: use INLINE_SITE_DATA (set by data-inline.js) as the baseline.
// On GitHub Pages (http/https), also attempt a cache-busted fetch of data.json
// so that published edits are always reflected. Falls back gracefully on file://.
let _siteData = null;

async function loadData() {
  if (_siteData) return _siteData;

  // On http(s), try to fetch the latest data.json from the server
  if (location.protocol === 'http:' || location.protocol === 'https:') {
    try {
      const res = await fetch('data.json?v=' + Date.now());
      if (res.ok) {
        _siteData = await res.json();
        return _siteData;
      }
    } catch (e) {
      // fall through to inline
    }
  }

  // Fallback: use the inline data bundled in data-inline.js
  if (typeof INLINE_SITE_DATA !== 'undefined') {
    _siteData = INLINE_SITE_DATA;
    return _siteData;
  }

  throw new Error('Could not load site data. Make sure data-inline.js exists.');
}

// ── Nav active state ──────────────────────────────────────────
function setNavActive() {
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href').split('/').pop();
    a.classList.toggle('active', href === path || (path === '' && href === 'index.html'));
  });
}

// ── Nav HTML ──────────────────────────────────────────────────
function buildNav(activePage) {
  const pages = [
    { href: 'index.html',        label: 'Home' },
    { href: 'about.html',        label: 'About' },
    { href: 'publications.html', label: 'Publications' },
    { href: 'research.html',     label: 'Research' },
    { href: 'contact.html',      label: 'Contact' }
  ];

  const links = pages.map(p =>
    `<li><a href="${p.href}" class="${p.href === activePage ? 'active' : ''}">${p.label}</a></li>`
  ).join('');

  return `
<nav class="site-nav">
  <a class="nav-logo" href="index.html">AK</a>
  <ul class="nav-links">
    ${links}
    <li>
      <button class="lang-toggle" id="lang-toggle" onclick="Lang.toggle(); renderPage();">
        ${Lang.isUrdu() ? '🇺🇸 English' : '🇵🇰 اردو'}
      </button>
    </li>
  </ul>
</nav>`;
}

// ── BibTeX toggle / copy ──────────────────────────────────────
function toggleBibtex(btn) {
  const wrap = btn.nextElementSibling;
  wrap.classList.toggle('open');
  btn.textContent = wrap.classList.contains('open') ? '▲ Hide BibTeX' : '▼ BibTeX';
}

function copyBibtex(btn) {
  const code = btn.nextElementSibling;
  navigator.clipboard.writeText(code.textContent.trim()).then(() => {
    btn.textContent = 'Copied!';
    btn.classList.add('copied');
    setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 2000);
  });
}

// ── Helpers ───────────────────────────────────────────────────
function t(obj, enKey, urKey) {
  // Return urdu field if urdu mode and it exists, else english
  if (Lang.isUrdu() && obj[urKey]) return obj[urKey];
  return obj[enKey];
}

function escHtml(s) {
  return String(s)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ── Init on every page ────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  Lang.applyToPage();
  if (typeof renderPage === 'function') renderPage();
});
