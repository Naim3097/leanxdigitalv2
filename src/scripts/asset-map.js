// Brand asset map, previews only. Base.astro inlines this file and the page's data (lib/asset-map.ts) when
// the map is on; production builds never include either. It outlines every spot on the page where a brand
// asset goes (src/data/brand-assets.ts), labels it with its placement id and the assets it needs, and lists
// them in a panel. Open or close it with the "Assets" tab on the left edge, Shift+A, or ?assets in the
// address; #asset-HOME-03 jumps to one placement. ?assets=doc pins the outlines to the page instead of the
// screen, for full-page screenshots. Plain JavaScript, inlined as is: no build step touches it.
(() => {
  const source = document.getElementById('asset-map-data');
  if (!source) return;
  let data;
  try {
    data = JSON.parse(source.textContent || '{}');
  } catch {
    return;
  }

  const init = () => {
    const placements = data.placements || [];
    const assets = data.assets || {};
    const families = data.families || {};
    const params = new URLSearchParams(location.search);
    const docMode = params.get('assets') === 'doc';
    // #asset-HOME-03 names one spot; an address that cannot be decoded is read as written
    const idFromHash = () => {
      if (!location.hash.startsWith('#asset-')) return '';
      const raw = location.hash.slice(7);
      try {
        return decodeURIComponent(raw);
      } catch {
        return raw;
      }
    };
    const hashId = idFromHash();
    const KEY = 'lxd-asset-map';
    const stored = (() => {
      try {
        return sessionStorage.getItem(KEY);
      } catch {
        return null;
      }
    })();
    const remember = (value) => {
      try {
        sessionStorage.setItem(KEY, value);
      } catch {
        /* private mode: the map just won't remember */
      }
    };

    const familyOf = (id) => String(id).split('-')[0];
    const colourOf = (id) => (families[familyOf(id)] || {}).colour || '#111827';
    const familyName = (id) => (families[familyOf(id)] || {}).name || familyOf(id);
    const esc = (s) =>
      String(s ?? '').replace(
        /[&<>"']/g,
        (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
      );
    const tint = (hex, a) => {
      const n = parseInt(hex.slice(1), 16);
      return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
    };
    const mono = "ui-monospace,'SF Mono','Cascadia Mono',Menlo,Consolas,monospace";
    const sans = "system-ui,-apple-system,'Segoe UI',Roboto,sans-serif";

    // On a phone the panel is a sheet along the bottom; --am-b lifts it (and the side panel, where they
    // meet) above the site's navigation pill
    const style = document.createElement('style');
    style.textContent = `
.am-tab{position:fixed;left:0;top:50%;z-index:10050;display:flex;align-items:center;gap:6px;padding:12px 7px;border:0;border-radius:8px 0 0 8px;background:#111827;color:#fff;font:600 12px/1 ${mono};letter-spacing:.04em;writing-mode:vertical-rl;transform:translateY(-50%) rotate(180deg);cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.25)}
.am-tab[hidden]{display:none}
.am-tab:focus-visible{outline:2px solid #fff;outline-offset:-4px}
.am-tab b{color:#facc15}
.am-layer{position:fixed;inset:0;z-index:10040;pointer-events:none}
.am-layer[hidden]{display:none}
.am-layer.am-doc{position:absolute;inset:auto;left:0;top:0;width:100%;overflow:hidden}
.am-box{position:absolute;left:0;top:0;box-sizing:border-box;border:2px dashed var(--c);border-radius:6px;background:var(--t);box-shadow:0 0 0 1px rgba(255,255,255,.85),inset 0 0 0 1px rgba(255,255,255,.55);pointer-events:none}
.am-box.am-sel{border-style:solid;border-width:3px;background:var(--t2)}
.am-label{position:absolute;left:0;top:0;display:flex;flex-wrap:wrap;align-items:center;gap:3px 5px;max-width:280px;margin:0;padding:4px 7px;border:0;border-radius:6px;background:var(--c);color:#fff;font:600 11px/1.3 ${mono};text-align:left;box-shadow:0 0 0 1px rgba(255,255,255,.9),0 3px 10px rgba(0,0,0,.28);pointer-events:auto;cursor:pointer}
.am-label:focus-visible{outline:2px solid #000;outline-offset:2px}
.am-label i{font-style:normal;font-weight:500}
.am-label span{padding:1px 4px;border-radius:4px;background:#fff;color:var(--c);font-weight:600}
.am-label em{flex-basis:100%;font:400 11px/1.3 ${sans};opacity:.95}
.am-panel{position:fixed;top:12px;right:12px;bottom:var(--am-b,12px);z-index:10060;display:flex;flex-direction:column;width:min(390px,calc(100vw - 24px));overflow:hidden;border-radius:14px;background:#fff;color:#111827;font:400 13px/1.45 ${sans};text-align:left;box-shadow:0 0 0 1px rgba(0,0,0,.08),0 24px 60px rgba(0,0,0,.28)}
.am-panel[hidden]{display:none}
.am-panel.am-aside{visibility:hidden}
.am-head{padding:14px 16px 10px;border-bottom:1px solid #e5e7eb}
.am-title{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0;font:600 14px/1.3 ${sans}}
.am-sub{margin:4px 0 0;color:#4b5563;font-size:12px}
.am-tools{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.am-btn{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border:1px solid #d1d5db;border-radius:999px;background:#fff;color:#111827;font:500 12px/1.2 ${sans};text-decoration:none;cursor:pointer}
.am-btn:hover{border-color:#111827}
.am-btn[aria-pressed=true]{background:#111827;border-color:#111827;color:#fff}
.am-btn:focus-visible,.am-item:focus-visible{outline:2px solid #2563eb;outline-offset:2px}
.am-legend{display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:10px;color:#374151;font-size:11px}
.am-legend span{display:inline-flex;align-items:center;gap:4px}
.am-legend span::before{content:'';flex:none;width:10px;height:10px;border-radius:3px;background:var(--c)}
.am-list{flex:1;overflow:auto;padding:8px 10px 14px;overscroll-behavior:contain}
.am-group{margin:12px 6px 4px;color:#6b7280;font:600 11px/1.3 ${sans};letter-spacing:.06em;text-transform:uppercase}
.am-item{display:block;width:100%;margin:0 0 6px;padding:10px 12px;border:1px solid #e5e7eb;border-left:4px solid var(--c);border-radius:10px;background:#fff;color:inherit;font:inherit;text-align:left;cursor:pointer}
.am-item:hover{border-color:#9ca3af;border-left-color:var(--c)}
.am-item[aria-current=true]{background:#f9fafb;border-color:#111827;border-left-color:var(--c);cursor:default}
.am-id{font:700 12px/1.3 ${mono};color:var(--c)}
.am-sec{font-weight:600}
.am-meta{color:#6b7280;font-size:12px}
.am-now{margin-top:4px;color:#374151;font-size:12px}
.am-assets{margin-top:8px;display:grid;gap:6px}
.am-asset{padding:8px 10px;border-radius:8px;background:#f3f4f6}
.am-asset b{font-family:${mono};color:var(--c)}
.am-asset p{margin:4px 0 0;font-size:12px;color:#374151}
.am-asset .am-spec{color:#4b5563}
.am-detail{display:none}
.am-item[aria-current=true] .am-detail{display:block}
.am-empty{margin:16px 6px;color:#4b5563}
.am-foot{padding:10px 16px;border-top:1px solid #e5e7eb;font-size:12px;color:#4b5563}
.am-panel.am-min .am-list,.am-panel.am-min .am-legend,.am-panel.am-min .am-foot{display:none}
.am-panel.am-min{bottom:auto}
@media (max-width:640px){.am-panel{top:auto;left:8px;right:8px;bottom:var(--am-b,8px);width:auto;max-height:min(58vh,calc(100vh - var(--am-b,8px) - 96px))}.am-panel.am-min{bottom:var(--am-b,8px)}}
@media (max-width:640px),(max-height:480px){.am-head{padding:10px 12px 8px}.am-sub{font-size:11.5px}.am-tools{margin-top:8px}.am-legend{flex-wrap:nowrap;margin-top:8px;overflow-x:auto;white-space:nowrap;scrollbar-width:none}.am-foot{display:none}.am-list{padding:6px 8px 10px}}
@media print{.am-tab,.am-panel{display:none!important}}
`;
    document.head.append(style);

    // Every placement listed for this page, with the elements its selector matches
    const items = placements.map((p) => {
      let els = [];
      try {
        els = Array.from(document.querySelectorAll(p.selector)).slice(0, 24);
      } catch {
        els = [];
      }
      return {
        p,
        els,
        boxes: [],
        label: null,
        lk: '',
        size: null,
        colour: colourOf((p.assets && p.assets[0]) || p.id),
        shown: false,
      };
    });
    const found = items
      .filter((i) => i.els.length)
      .sort((a, b) => (a.els[0].compareDocumentPosition(b.els[0]) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    // A spot listed for this page that matches nothing has a broken selector. A spot listed for every page can
    // be missing from one on purpose (its hiddenWhen says when), so it has a group of its own.
    const missing = items.filter((i) => !i.els.length && !i.p.global);
    const elsewhere = items.filter((i) => !i.els.length && i.p.global);
    const usedFamilies = [...new Set(found.flatMap((i) => (i.p.assets || []).map(familyOf)))];

    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'am-tab';
    tab.setAttribute('aria-expanded', 'false');
    tab.setAttribute('aria-controls', 'am-panel');
    tab.innerHTML = `Assets <b>${found.length}</b>`;
    tab.title = 'Brand asset map (Shift+A)';

    const layer = document.createElement('div');
    layer.className = docMode ? 'am-layer am-doc' : 'am-layer';
    layer.setAttribute('aria-hidden', 'true');
    layer.hidden = true;

    const panel = document.createElement('aside');
    panel.className = 'am-panel';
    panel.id = 'am-panel';
    panel.hidden = true;
    panel.setAttribute('aria-label', 'Brand asset map');
    panel.setAttribute('data-lenis-prevent', '');

    const assetBlock = (id) => {
      const a = assets[id];
      if (!a) return `<div class="am-asset" style="--c:${colourOf(id)}"><b>${esc(id)}</b> is not in the checklist</div>`;
      return `<div class="am-asset" style="--c:${colourOf(id)}">
        <b>${esc(a.id)}</b> ${esc(a.name)}
        <p class="am-spec">${esc(a.type)} · ${esc(a.status)} · ${esc(a.priority)} · ${esc(a.source)}</p>
        <div class="am-detail">
          <p>${esc(a.brief)}</p>
          ${a.mustShow ? `<p><strong>Show:</strong> ${esc(a.mustShow)}</p>` : ''}
          ${a.mustAvoid ? `<p><strong>Avoid:</strong> ${esc(a.mustAvoid)}</p>` : ''}
          <p class="am-spec"><strong>Size:</strong> ${esc(a.sizes)}</p>
          <p class="am-spec"><strong>Format:</strong> ${esc(a.format)}</p>
          ${a.motion ? `<p class="am-spec"><strong>Motion:</strong> ${esc(a.motion)}</p>` : ''}
          <p class="am-spec"><strong>Alt text:</strong> ${esc(a.alt)}</p>
          ${a.dependsOn ? `<p class="am-spec"><strong>Needs:</strong> ${esc(a.dependsOn)}</p>` : ''}
        </div>
      </div>`;
    };
    const stateText = (i) => (i.shown ? '' : ` · hidden now: ${i.p.hiddenWhen || 'not visible at this size or in this state'}`);
    const itemHtml = (i, note) => `
      <button type="button" class="am-item" data-id="${esc(i.p.id)}" style="--c:${i.colour}">
        <span class="am-id">${esc(i.p.id)}</span> <span class="am-sec">${esc(i.p.section)}</span>
        <div class="am-meta">${esc(i.p.weight)}${note ? ` · ${esc(note)}` : ''}<span class="am-state">${
          note ? '' : esc(stateText(i))
        }</span></div>
        <div class="am-now">Now: ${esc(i.p.now)}</div>
        <div class="am-detail am-now"><strong>How it sits:</strong> ${esc(i.p.guidance)}</div>
        <div class="am-assets">${(i.p.assets || []).map(assetBlock).join('')}</div>
      </button>`;

    let current = '';
    const render = () => {
      const spots = `${found.length} ${found.length === 1 ? 'spot' : 'spots'}`;
      panel.innerHTML = `
        <div class="am-head">
          <p class="am-title">Brand asset map <button type="button" class="am-btn" data-act="close">Close</button></p>
          <p class="am-sub">${spots} on this page (${esc(data.page)}). Choose a label or a row for its brief.</p>
          <div class="am-tools">
            <button type="button" class="am-btn" data-act="boxes" aria-pressed="${!layer.hidden}">Outlines</button>
            <button type="button" class="am-btn" data-act="min" aria-pressed="${panel.classList.contains('am-min')}">Shrink</button>
            <a class="am-btn" href="${esc(data.checklist)}">Full checklist</a>
          </div>
          <div class="am-legend">${usedFamilies
            .map((f) => `<span style="--c:${colourOf(f)}">${esc(f)} ${esc(familyName(f))}</span>`)
            .join('')}</div>
        </div>
        <div class="am-list">
          ${found.length ? '' : '<p class="am-empty">No asset spots are listed for this page.</p>'}
          ${found.length ? `<p class="am-group">In page order</p>${found.map((i) => itemHtml(i, '')).join('')}` : ''}
          ${
            missing.length
              ? `<p class="am-group">Not found on this page (check the selector)</p>${missing
                  .map((i) => itemHtml(i, i.p.selector))
                  .join('')}`
              : ''
          }
          ${
            elsewhere.length
              ? `<p class="am-group">On every page, but not found on this one</p>${elsewhere
                  .map((i) => itemHtml(i, i.p.hiddenWhen ? `expected: ${i.p.hiddenWhen}` : `check the selector: ${i.p.selector}`))
                  .join('')}`
              : ''
          }
        </div>
        <div class="am-foot">Planning only: nothing here appears on the live site. Shift+A opens and closes the map.</div>`;
      if (current) select(current, false);
    };

    const isShown = (el) =>
      el.checkVisibility ? el.checkVisibility({ visibilityProperty: true, checkVisibilityCSS: true }) : true;
    // The width left for the page: on a wide screen the open panel covers the right-hand side
    const roomX = () => {
      const vw = document.documentElement.clientWidth;
      if (panel.hidden || panel.classList.contains('am-aside')) return vw;
      const p = panel.getBoundingClientRect();
      return p.width < vw / 2 ? Math.max(vw / 2, p.left - 8) : vw;
    };
    // Fully in view across (clear of the panel), or wider than that space and covering it
    const inViewX = (r) => {
      const w = roomX();
      return (r.left >= -1 && r.right <= w + 1) || (r.width > w && r.left <= 0 && r.right >= w);
    };

    // A spot can sit off to one side: in a carousel, or in a scene that slides sideways as the page scrolls
    // (the path on the home page). Scroll the carousel to it, or step through the scene until it is in view;
    // if it never fits, go back to where the jump first landed.
    const bringIn = (el) => {
      if (inViewX(el.getBoundingClientRect())) return;
      for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
        const cs = getComputedStyle(a);
        if (/auto|scroll/.test(cs.overflowX) && a.scrollWidth > a.clientWidth + 1) {
          const ar = a.getBoundingClientRect();
          const r = el.getBoundingClientRect();
          a.scrollBy({ left: r.left + r.width / 2 - (ar.left + ar.width / 2), behavior: 'instant' });
          return;
        }
        if (cs.position === 'sticky' && a.parentElement) {
          const scene = a.parentElement.getBoundingClientRect();
          const start = scrollY + scene.top;
          const end = Math.max(start, start + scene.height - innerHeight);
          const first = scrollY;
          let steps = 60;
          const step = () => {
            const r = el.getBoundingClientRect();
            if (inViewX(r)) return;
            const ahead = r.left > 0;
            const next = Math.min(end, Math.max(start, scrollY + (ahead ? 1 : -1) * innerHeight * 0.1));
            if (steps-- <= 0 || Math.abs(next - scrollY) < 1) {
              window.scrollTo({ top: first, behavior: 'instant' });
              return;
            }
            window.scrollTo({ top: next, behavior: 'instant' });
            requestAnimationFrame(() => requestAnimationFrame(step));
          };
          step();
          return;
        }
      }
    };

    const select = (id, scrollPage) => {
      current = id;
      for (const i of items) for (const b of i.boxes) b.node.classList.toggle('am-sel', i.p.id === id);
      for (const row of panel.querySelectorAll('.am-item')) row.setAttribute('aria-current', String(row.dataset.id === id));
      const row = panel.querySelector(`.am-item[data-id="${CSS.escape(id)}"]`);
      if (row) row.scrollIntoView({ block: 'nearest' });
      if (!scrollPage) return;
      const it = items.find((i) => i.p.id === id);
      if (!it) return;
      // The first match that is on show: a spot can also match hidden copies, such as links in the closed menu
      const el =
        it.els.find((e) => {
          const r = e.getBoundingClientRect();
          return r.width > 1 && r.height > 1 && isShown(e);
        }) || it.els.find((e) => e.getBoundingClientRect().height > 1);
      if (!el) return;
      const r = el.getBoundingClientRect();
      // On a phone the panel is a sheet at the bottom, so the spot goes in the space above it
      const room = innerWidth <= 640 && !panel.hidden ? Math.max(160, panel.getBoundingClientRect().top) : innerHeight;
      const top = scrollY + r.top - Math.max(72, (room - Math.min(r.height, room)) / 2);
      window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
      bringIn(el);
    };

    // One box per matched element and one label per placement
    for (const i of found) {
      for (let n = 0; n < i.els.length; n++) {
        const b = document.createElement('div');
        b.className = 'am-box';
        b.style.setProperty('--c', i.colour);
        b.style.setProperty('--t', tint(i.colour, 0.04));
        b.style.setProperty('--t2', tint(i.colour, 0.09));
        layer.append(b);
        i.boxes.push({ node: b, k: '' });
      }
      const l = document.createElement('button');
      l.type = 'button';
      l.className = 'am-label';
      l.style.setProperty('--c', i.colour);
      l.tabIndex = -1;
      const names = (i.p.assets || []).map((id) => (assets[id] ? `${id} ${assets[id].name}` : id)).join('; ');
      l.title = `${i.p.id} · ${i.p.section}: ${names}`;
      l.innerHTML = `${esc(i.p.id)} <i>${esc(i.p.weight)}</i>${(i.p.assets || [])
        .map((id) => `<span>${esc(id)}</span>`)
        .join('')}${docMode ? `<em>${esc(names)}</em>` : ''}`;
      l.addEventListener('click', () => reveal(i.p.id, false));
      layer.append(l);
      i.label = l;
    }

    // Writes only what changed since the last frame
    const setBox = (box, k) => {
      if (box.k === k) return;
      box.k = k;
      const s = box.node.style;
      if (k === 'none') {
        s.display = 'none';
        return;
      }
      const [x, y, w, h] = k.split(',');
      s.display = '';
      s.transform = `translate(${x}px, ${y}px)`;
      s.width = `${w}px`;
      s.height = `${h}px`;
    };
    const setLabel = (i, k) => {
      if (i.lk === k) return;
      i.lk = k;
      const s = i.label.style;
      if (k === 'none') {
        s.display = 'none';
        return;
      }
      const [x, y] = k.split(',');
      s.display = '';
      s.transform = `translate(${x}px, ${y}px)`;
    };

    const layout = () => {
      const vw = document.documentElement.clientWidth;
      const vh = innerHeight;
      const dx = docMode ? scrollX : 0;
      const dy = docMode ? scrollY : 0;
      // Read everything first, then write, so the page is laid out once per frame
      const reads = found.map((i) =>
        i.els.map((el) => {
          const r = el.getBoundingClientRect();
          return { r, ok: r.width > 1 && r.height > 1 && isShown(el) };
        }),
      );
      const fresh = found.filter((i) => !i.size);
      for (const i of fresh) i.label.style.display = '';
      for (const i of fresh) i.size = { w: i.label.offsetWidth, h: i.label.offsetHeight };
      for (const i of fresh) i.label.style.display = i.lk === 'none' ? 'none' : '';
      let changed = false;
      const order = [];
      found.forEach((i, k) => {
        let first = null;
        let any = false;
        reads[k].forEach(({ r, ok }, n) => {
          if (ok) any = true;
          // No box for what is off screen, above or below (on screen) or entirely to one side
          const off = !ok || r.right <= 0 || r.left >= vw || (!docMode && (r.bottom < -60 || r.top > vh + 60));
          if (off) {
            setBox(i.boxes[n], 'none');
            return;
          }
          setBox(
            i.boxes[n],
            `${Math.round(r.left + dx)},${Math.round(r.top + dy)},${Math.round(r.width)},${Math.round(r.height)}`,
          );
          if (!first) first = r;
        });
        if (any !== i.shown) {
          i.shown = any;
          changed = true;
        }
        if (first) order.push([i, first]);
        else setLabel(i, 'none');
      });
      // Labels: inside the top left corner of a large box, above a small one, never on top of each other
      order.sort((a, b) => a[1].top - b[1].top || a[1].left - b[1].left);
      const taken = [];
      for (const [i, r] of order) {
        const { w, h } = i.size;
        const inside = r.width >= w + 12 && r.height >= h + 12;
        const x = Math.min(Math.max(4, r.left + (inside ? 6 : 0)), vw - w - 4);
        let y = inside ? r.top + 6 : r.top - h - 4;
        // On screen, a label stays in view while its box does
        if (!docMode) y = Math.max(y, Math.min(8, r.bottom - h - 6));
        for (let tries = 0; tries < 12; tries++) {
          const hit = taken.find((t) => x < t.x + t.w + 4 && x + w + 4 > t.x && y < t.y + t.h + 3 && y + h + 3 > t.y);
          if (!hit) break;
          y = hit.y + hit.h + 4;
        }
        taken.push({ x, y, w, h });
        setLabel(i, `${Math.round(x + dx)},${Math.round(y + dy)}`);
      }
      if (docMode) layer.style.height = `${document.documentElement.scrollHeight}px`;
      if (changed && !panel.hidden) {
        // Update the "hidden now" notes in place, so the list does not jump while the page scrolls
        for (const i of found) {
          const span = panel.querySelector(`.am-item[data-id="${CSS.escape(i.p.id)}"] .am-state`);
          if (span) span.textContent = stateText(i);
        }
      }
    };

    // On screen, the outlines are redrawn once per frame while anything scrolls (the page or a carousel),
    // changes size, or runs a CSS animation or transition (blocks rise into place as they come into view),
    // and on a slow beat for anything else. When nothing moves, the map does almost no work.
    let raf = 0;
    let beat = 0;
    let watching = false;
    let hotUntil = 0;
    const schedule = () => {
      if (raf || layer.hidden) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (layer.hidden) return;
        layout();
        if (performance.now() < hotUntil) schedule();
      });
    };
    // A started animation or transition keeps the redraw going every frame for a little over a second. A
    // transition of colour or opacity (the hero video's crossfade) moves nothing, so it is left out.
    const still = /^(opacity|visibility|color|background|border-color|outline|box-shadow|filter|backdrop-filter|fill|stroke|text-decoration)/;
    const heat = (e) => {
      if (e && e.type === 'transitionstart' && still.test(e.propertyName || '')) return;
      hotUntil = performance.now() + 1200;
      schedule();
    };
    const motionStarts = ['animationstart', 'transitionstart'];
    const motionEnds = ['animationend', 'animationcancel', 'transitionend', 'transitioncancel'];
    const resizes = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : null;
    // A carousel that moves on its own (the home page has one) redraws the outlines only while it is on
    // screen: off screen, none of its boxes are drawn
    let onScreen = new WeakMap();
    const sights =
      typeof IntersectionObserver === 'function'
        ? new IntersectionObserver((entries) => {
            for (const e of entries) onScreen.set(e.target, e.isIntersecting);
          })
        : null;
    const onScroll = (e) => {
      const t = e.target;
      if (sights && t instanceof Element) {
        if (!onScreen.has(t)) {
          onScreen.set(t, true);
          sights.observe(t);
        } else if (!onScreen.get(t)) return;
      }
      schedule();
    };
    const listen = { capture: true, passive: true };
    const watch = (on) => {
      if (on === watching) return;
      watching = on;
      if (on) {
        onScreen = new WeakMap();
        addEventListener('scroll', onScroll, listen);
        // The pointer moves the custom cursor and pulls the magnetic buttons, both eased by script
        addEventListener('pointermove', heat, listen);
        for (const type of motionStarts) document.addEventListener(type, heat, listen);
        for (const type of motionEnds) document.addEventListener(type, schedule, listen);
        if (resizes) {
          resizes.observe(document.documentElement);
          for (const i of found) for (const el of i.els) resizes.observe(el);
        }
        beat = setInterval(schedule, 500);
        schedule();
      } else {
        removeEventListener('scroll', onScroll, listen);
        removeEventListener('pointermove', heat, listen);
        for (const type of motionStarts) document.removeEventListener(type, heat, listen);
        for (const type of motionEnds) document.removeEventListener(type, schedule, listen);
        hotUntil = 0;
        if (sights) sights.disconnect();
        if (resizes) resizes.disconnect();
        clearInterval(beat);
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    // Keep the panel clear of the site's navigation pill, so its menu stays in reach with the map open
    const pill = document.querySelector('.navpill');
    const fitPanel = () => {
      if (panel.hidden) return;
      const r = pill ? pill.getBoundingClientRect() : null;
      const p = panel.getBoundingClientRect();
      if (r && r.height > 0 && r.top < innerHeight && r.left < p.right && r.right > p.left) {
        panel.style.setProperty('--am-b', `${Math.ceil(innerHeight - r.top + 8)}px`);
      } else {
        panel.style.removeProperty('--am-b');
      }
    };
    // While the site's menu is open, the panel steps aside (the outlines stay)
    const menu = document.querySelector('.navpill-menu');
    if (menu) menu.addEventListener('toggle', () => panel.classList.toggle('am-aside', menu.open));

    const showBoxes = (on) => {
      layer.hidden = !on;
      watch(on && !docMode);
      if (on && docMode) layout();
      const btn = panel.querySelector('[data-act="boxes"]');
      if (btn) btn.setAttribute('aria-pressed', String(on));
    };
    const showPanel = (on) => {
      panel.hidden = !on;
      tab.setAttribute('aria-expanded', String(on));
      if (on) {
        render();
        fitPanel();
      }
    };
    let opened = false;
    const setOpen = (on) => {
      // On a phone the panel starts small, so the outlines stay in view
      if (on && !opened && innerWidth <= 640) panel.classList.add('am-min');
      if (on) opened = true;
      showBoxes(on);
      showPanel(on && !docMode);
      tab.hidden = docMode && on;
      remember(on ? 'open' : 'closed');
    };
    const isOpen = () => !layer.hidden || !panel.hidden;
    // Closing from inside the panel hands the focus back to the tab
    const close = () => {
      const inside = panel.contains(document.activeElement);
      setOpen(false);
      if (inside) tab.focus();
    };
    const focusPanel = () => {
      const button = panel.querySelector('[data-act="close"]');
      if (button && !panel.hidden) button.focus({ preventScroll: true });
    };
    // One spot's brief: the panel opens at full size, so the row and its brief are in view
    const reveal = (id, scrollPage) => {
      opened = true;
      panel.classList.remove('am-min');
      setOpen(true);
      select(id, scrollPage);
    };

    panel.addEventListener('click', (e) => {
      const t = e.target instanceof Element ? e.target : null;
      const act = t && t.closest('[data-act]');
      if (act) {
        const a = act.getAttribute('data-act');
        if (a === 'close') {
          setOpen(false);
          tab.focus();
        }
        if (a === 'boxes') showBoxes(layer.hidden);
        if (a === 'min') {
          panel.classList.toggle('am-min');
          act.setAttribute('aria-pressed', String(panel.classList.contains('am-min')));
          fitPanel();
        }
        return;
      }
      const row = t && t.closest('.am-item');
      if (row) select(row.dataset.id, true);
    });
    // The tab opens whatever is closed (the outlines or the panel), and closes the map when both are open
    tab.addEventListener('click', () => {
      if (!layer.hidden && !panel.hidden) {
        close();
        return;
      }
      setOpen(true);
      focusPanel();
    });
    // In the capture phase, so the site's own Escape handling (it closes the menu) has not run yet
    addEventListener(
      'keydown',
      (e) => {
        if (e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey && (e.key === 'A' || e.key === 'a')) {
          const t = e.target;
          if (t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
          if (isOpen()) close();
          else {
            setOpen(true);
            focusPanel();
          }
          return;
        }
        // Escape closes the map whenever it is open, unless the site's menu is open: that closes first
        if (e.key === 'Escape' && isOpen() && !(menu && menu.open)) close();
      },
      true,
    );
    addEventListener('hashchange', () => {
      const id = idFromHash();
      if (id) reveal(id, true);
    });
    addEventListener('resize', () => {
      for (const i of found) i.size = null;
      if (docMode && !layer.hidden) layout();
      else schedule();
      fitPanel();
    });

    // The tab comes before the panel, so Tab moves from the tab into the panel
    document.body.append(layer, tab, panel);
    const startOpen = params.has('assets') || Boolean(hashId) || stored === 'open' || (data.open && stored !== 'closed');
    if (!startOpen) return;
    setOpen(true);
    const settle = () => {
      for (const i of found) i.size = null;
      if (!layer.hidden) layout();
      fitPanel();
      if (hashId) reveal(hashId, true);
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => setTimeout(settle, 150));
    else setTimeout(settle, 300);
    if (docMode) addEventListener('load', () => setTimeout(settle, 200));
  };

  // After the deferred site script has run, so elements it adds or changes are in place
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
