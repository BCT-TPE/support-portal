// Support Portal module pages (2026-11-19): shared sample data and helpers.
// Parts, BOMs and stock are made up for the proposal. Part numbers, names and in-stock flags match the
// replacement catalogue in ticket.html, so a part looks the same on a claim, in a BOM and in Parts.
(function () {
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var CAT = ['1220-fc4700a02', '1250-x10npb-04', '1510-rd01f-0001', '1520-m629r-0001', '1520-r29r-0001', '1529-165dq2-03', '1529-165dq2-04', '152a-11sp12-01', '152a-1971bk-01', '152a-r29r12-01', '152c-acceso-02'];

  // The claim's In stock / Out of stock is EU Central (the dealers in the samples are Hungarian), so R29-R and M629-R match the claim page.
  // Stock per warehouse: [on hand, reserved, quarantined, inbound, inbound date]. Available = what the inventory system reports as free to ship.
  var WH = ['EU Central · Budapest', 'EU West · Lelystad', 'Taiwan HQ · Taichung'];
  var PARTS = [
    { code: '1520-R29R-0001', name: 'R.Hub R29-R 28H 142x12 DB', unit: 'pcs', status: 'Obsolete', sub: ['1520-M629R-0001'], stock: [[6, 2, 1, 0], [0, 0, 0, 0], [0, 0, 0, 0]], note: 'No longer made. 3 left in EU Central. After that, use the M629-R hub with its own freehub body.' },
    { code: '1520-M629R-0001', name: 'R.Hub M629-R 24HX142/Ø12mm BLK DB 6-BLT', unit: 'pcs', status: 'Active', stock: [[0, 0, 0, 40, 'Dec 04, 2026'], [3, 3, 0, 0], [120, 20, 0, 0]], stale: true },
    { code: '152A-11SP12-01', name: 'Shimano freehub body for R29-R/M10-R/R18R32', unit: 'pcs', status: 'Active', stock: [[14, 3, 0, 0], [6, 0, 0, 0], [40, 0, 0, 0]] },
    { code: '1529-165DQ2-03', name: 'Freehub body for M629-R', unit: 'pcs', status: 'Active', stock: [[9, 1, 0, 0], [4, 0, 0, 0], [60, 0, 0, 0]] },
    { code: '1529-165DQ2-04', name: 'Freehub body for M629-R1', unit: 'pcs', status: 'Active', stock: [[0, 0, 0, 12, 'Nov 28, 2026'], [0, 0, 0, 0], [25, 5, 0, 0]] },
    { code: '152A-1971BK-01', name: 'End cap left R29-R', unit: 'pcs', status: 'Active', stock: [[22, 0, 0, 0], [10, 0, 0, 0], [80, 0, 0, 0]] },
    { code: '152A-R29R12-01', name: 'R. axle and end cap right R29-R', unit: 'pcs', status: 'Active', stock: [[0, 0, 0, 0], [1, 1, 0, 0], [15, 0, 0, 0]] },
    { code: '152C-ACCESO-02', name: 'Bearing set R29-R (2x 15267 2RS)', unit: 'set', status: 'Active', stock: [[30, 4, 2, 0], [12, 0, 0, 0], [200, 0, 0, 0]] },
    { code: '1510-RD01F-0001', name: 'F.Hub RD01F disc brake 24H 100 alloy', unit: 'pcs', status: 'Active', stock: [[0, 0, 0, 10, 'Dec 10, 2026'], [2, 2, 0, 0], [35, 0, 0, 0]] },
    { code: '1220-FC4700A02', name: 'Chainwheel FC-4700 Tiagra 10S 50x34 170mm', unit: 'pcs', status: 'Active', stock: [[0, 0, 0, 0], [0, 0, 0, 6, 'Dec 01, 2026'], [18, 2, 0, 0]] },
    { code: '1250-X10NPB-04', name: 'KMC X10-1 1/2" x 11/128" 112L NP/BK', unit: 'pcs', status: 'Active', stock: [[48, 6, 0, 0], [20, 0, 0, 0], [300, 0, 0, 0]] }
  ];
  var PM = {}; PARTS.forEach(function (p) { PM[p.code] = p; });
  var img = function (code) { var k = String(code).toLowerCase(); return CAT.indexOf(k) > -1 ? 'assets/parts/cat/' + k + '.webp' : ''; };
  var avail = function (row) { return Math.max(0, row[0] - row[1] - row[2]); };
  var total = function (p) { return p.stock.reduce(function (n, r) { return n + avail(r); }, 0); };
  var partCell = function (code, name) {
    var p = PM[code], src = img(code);
    return '<div class="sp-pt">' + (src ? '<img src="' + src + '" alt="">' : '<span class="ph" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="3"></circle></svg></span>') +
      '<div><b>' + esc(name || (p && p.name) || code) + '</b><span>' + esc(code) + '</span></div></div>';
  };
  var stockTag = function (code) {
    var p = PM[code]; if (!p) return '<span class="sp-tag line">No data</span>';
    var n = total(p);
    return n > 0 ? '<span class="sp-tag ok">' + n + ' available</span>' : '<span class="sp-tag bad">Out of stock</span>';
  };

  // Dialog with focus on the dialog itself, Esc and the X close it, focus returns to the opener.
  var X = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>';
  function dialog(o) {
    var back = document.activeElement;
    var d = document.createElement('div'); d.className = 'sp-dlg';
    var sm = !/<(input|textarea|select)\b/i.test(o.body); /* 2026-12-15 no fields = one-sentence confirm, small dialog (DS Dialog README:5) */
    d.innerHTML = '<div class="sp-dlg-c' + (sm ? ' sm' : '') + '" role="dialog" aria-modal="true" aria-labelledby="spDlgT" tabindex="-1"><div class="sp-dlg-h"><div><h2 id="spDlgT">' + esc(o.title) + '</h2></div><button type="button" class="sp-x" aria-label="Close">' + X + '</button></div>' +
      '<div class="sp-dlg-b">' + o.body + '</div><div class="sp-dlg-f"><button type="button" class="sp-btn" data-cancel>Cancel</button><button type="button" class="sp-btn ' + (o.danger ? 'danger' : 'pri') + '" data-ok>' + esc(o.ok) + '</button></div></div>';
    document.body.appendChild(d);
    var card = d.querySelector('.sp-dlg-c'); card.focus({ focusVisible: false });
    var close = function () { d.remove(); document.removeEventListener('keydown', key); if (back && back.focus) back.focus({ focusVisible: false }); };
    var key = function (e) { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', key);
    d.addEventListener('click', function (e) {
      if (e.target === d || e.target.closest('.sp-dlg-h .sp-x') || e.target.closest('[data-cancel]')) close(); /* 2026-12-09 only the header X closes; an x inside the body (Remove file) does not */
      else if (e.target.closest('[data-ok]')) { if (!o.onOk || o.onOk(d) !== false) close(); else missing(d); }
    });
    if (o.onOpen) o.onOpen(d);
    return d;
  }
  /* 2026-12-08 design system rule (Service Management README): the primary button is never disabled; pressing it with fields missing
     takes you to the first missing field, marks them red and shows a Toast at the top saying what is still needed. Red text under each field stays. */
  function missing(d) {
    var bad = [].slice.call(d.querySelectorAll('.bad')); if (!bad.length) return;
    var names = bad.map(function (b) { if (b.getAttribute('data-name')) return b.getAttribute('data-name'); var f = b.closest('.sp-f'), l = f && f.querySelector('label, .dc-fl'); return l ? l.textContent.replace('*', '').trim() : ''; }).filter(function (x, i, a) { return x && a.indexOf(x) === i; });
    var first = bad[0], target = first.matches('input,select,textarea') ? first : first.querySelector('input,select,textarea');
    first.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); if (target) target.focus({ preventScroll: true });
    if (names.length) toast(names.length === 1 ? 'Please complete "' + names[0] + '".' : 'Please complete all required fields.'); /* 2026-12-09 same wording as Service Management msgOf() */
  }
  // Required field check used by every dialog: red border and a line of text under the field.
  function need(d, sel, msg) {
    var f = d.querySelector(sel), e = f && f.parentElement.querySelector('.sp-err');
    var bad = !f || !String(f.value).trim();
    if (f) f.classList.toggle('bad', bad); if (e) e.textContent = bad ? msg : '';
    return !bad;
  }
  var toast = function (m, k, a) { if (window.tkToast) window.tkToast(m, k); else window.SP_NAV.toast(m, k, a); }; /* a = { label, fn }: a link at the end (2026-12-16 Next to review) */
  /* 2026-12-16 Service Management: changing a field clears its own error (Documents upload kept "Enter a title" after the title was typed) */
  var clrErr = function (e) { var f = e.target; if (!f || !f.classList || !f.classList.contains('bad') || !String(f.value).trim()) return; f.classList.remove('bad'); var er = f.parentElement && f.parentElement.querySelector('.sp-err'); if (er) er.textContent = ''; };
  document.addEventListener('input', clrErr); document.addEventListener('change', clrErr);

  /* 2026-12-09 Segmented, same as Service Management components/Segmented (.sm-seg): two or three choices, outlined buttons,
     38px high, 8px apart, equal width. The value lives in a hidden input with the field id, so v('#id') keeps working.
     Fires 'change' on that input. Delete this block and the .sp-seg CSS to go back to selects. */
  var seg = function (id, opts, cur) {
    opts = opts.map(function (o) { return typeof o === 'string' ? [o, o] : o; });
    if (cur == null) cur = opts[0][0];
    return '<div class="sp-seg" role="radiogroup" aria-labelledby="' + id + '-l" data-seg="' + id + '">' + opts.map(function (o) {
      var on = o[0] === cur; return '<button type="button" role="radio" aria-checked="' + on + '"' + (on ? ' class="on"' : '') + ' data-v="' + esc(o[0]) + '">' + esc(o[1]) + '</button>';
    }).join('') + '</div><input type="hidden" id="' + id + '" value="' + esc(cur) + '">';
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.sp-seg button'); if (!b) return;
    var g = b.parentNode, inp = document.getElementById(g.getAttribute('data-seg'));
    [].forEach.call(g.children, function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); });
    g.classList.remove('bad');
    if (inp && inp.value !== b.getAttribute('data-v')) { inp.value = b.getAttribute('data-v'); inp.dispatchEvent(new Event('change', { bubbles: true })); }
  });
  /* 2026-12-09 Radio group: for a small setting whose choice does not change what is below (Segmented is for that).
     Same family as the Service Management checkbox: 16px, 1.5px line border, brand when on. Value in a hidden input with the field id. */
  var radio = function (id, opts, cur) {
    opts = opts.map(function (o) { return typeof o === 'string' ? [o, o] : o; });
    if (cur == null) cur = opts[0][0]; /* '' = nothing picked yet: the person has to choose (2026-12-16 Who can see it) */
    return '<div class="sp-rg" role="radiogroup" aria-labelledby="' + id + '-l" data-rg="' + id + '">' + opts.map(function (o) {
      return '<label class="sp-rd"><input type="radio" name="' + id + '-r" value="' + esc(o[0]) + '"' + (o[0] === cur ? ' checked' : '') + '><span>' + esc(o[1]) + '</span></label>';
    }).join('') + '</div><input type="hidden" id="' + id + '" value="' + esc(cur) + '">';
  };
  document.addEventListener('change', function (e) {
    var g = e.target.closest && e.target.closest('.sp-rg'); if (!g || e.target.type !== 'radio') return;
    var inp = document.getElementById(g.getAttribute('data-rg')); g.classList.remove('bad'); var ge = g.parentElement.querySelector('.sp-err'); if (ge) ge.textContent = '';
    if (inp) { inp.value = e.target.value; inp.dispatchEvent(new Event('change', { bubbles: true })); }
  });
  /* 2026-12-09 Right side panel, like the Service Management Conversation panel on the claims list (Candace: details can be long).
     o: id, title, sub (grey line under the title), meta (status line), body, foot (bottom bar), anim (first open only).
     Anything with data-pane-x closes it: the X and the scrim (the scrim only shows at 1200 and below, where the panel is a drawer). */
  function pane(o) {
    return '<div class="sp-scrim" data-pane-x></div><aside class="sp-pane' + (o.anim ? ' in' : '') + '" id="' + o.id + '" role="region" aria-label="' + esc(o.title) + '">' +
      /* 2026-12-09 o.subR: something on the right of the grey line (Documents: the owner). Then the grey line is its own full-width row under the X, so its right edge lines up with the body. */
      '<div class="sp-pane-h' + (o.subR ? ' has-subr' : '') + '"><div class="sp-pane-t"><h2><span class="sp-pane-tt">' + esc(o.title) + '</span>' + (o.sub && !o.subR ? '<small>' + esc(o.sub) + '</small>' : '') + '</h2>' + (o.meta ? '<div class="sp-pane-m">' + o.meta + '</div>' : '') + '</div>' +
      '<button type="button" class="sp-x" data-pane-x aria-label="Close">' + X + '</button>' + (o.subR ? '<div class="sp-pane-sub"><span>' + esc(o.sub || '') + '</span><span class="sp-pane-sr">' + o.subR + '</span></div>' : '') + '</div>' +
      '<div class="sp-pane-b">' + o.body + '</div>' +
      /* 2026-12-09 actions live in a bar fixed to the panel bottom (SM bottom bar): undo-type actions left (Withdraw, Discard, Return), the rest right, primary last.
         No bar when the role has nothing to do. o.foot = { l: html, r: html } */
      (o.foot && (o.foot.l || o.foot.r) ? '<div class="sp-pane-ft"><div class="sp-pane-fl">' + (o.foot.l || '') + '</div><div class="sp-pane-fr">' + (o.foot.r || '') + '</div></div>' : '') + '</aside>';
  }
  /* 2026-12-09 a long list in a panel shows its first few items; "Show all N" opens the rest in place (no dialog). */
  function moreList(items, cap, label) {
    if (items.length <= cap) return items.join('');
    return items.map(function (h, i) { return i < cap ? h : h.replace(/^<(\w+)/, '<$1 data-sp-rest hidden'); }).join('') +
      '<button type="button" class="sp-more" data-sp-more>' + esc(label) + '</button>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-sp-more]'); if (!b) return;
    [].forEach.call(b.parentNode.querySelectorAll('[data-sp-rest]'), function (x) { x.hidden = false; });
    b.remove();
  });
  /* 2026-12-09 column widths the SM way: every column is its longest text + 24px (12px padding each side).
   The spare space goes to one column: the named one, or the last one when none is named (SM Drafts: columns packed from the left, space on the right).
   Widths are measured once per page and column set (first render, all rows for this role), then kept, so filtering never moves the columns. */
var FIT = {};
function fitCols(t, flexName) {
  if (!t || !t.tHead) return;
  var ths = [].slice.call(t.tHead.rows[0].cells), key = ths.map(function (h) { return h.textContent.trim(); }).join('|');
  ths.forEach(function (h, i) { if (flexName ? h.textContent.trim() === flexName : i === ths.length - 1) h.classList.add('fit-flex'); });
  t.classList.toggle('fit-last', !flexName);
  if (!FIT[key]) { t.classList.add('fit-m'); FIT[key] = ths.map(function (h) { return h.classList.contains('fit-flex') ? 0 : Math.ceil(h.getBoundingClientRect().width); }); t.classList.remove('fit-m'); }
  ths.forEach(function (h, i) { var w = FIT[key][i]; if (w) { h.style.width = w + 'px'; h.style.minWidth = w + 'px'; } });
  /* 2026-12-09 table wider than its card on desktop: the list switches to in-card scrolling (.sp-wide, see pages.css) */
  var pw = t.closest('.sp-pw'), tw = t.closest('.sp-tw');
  if (pw && tw && !pw.classList.contains('has-pane')) pw.classList.toggle('sp-wide', innerWidth > 1200 && t.offsetWidth > tw.clientWidth + 1);
}
window.addEventListener('resize', function () { [].forEach.call(document.querySelectorAll('.sp-pw .sp-t'), function (t) { var pw = t.closest('.sp-pw'), tw = t.closest('.sp-tw'); if (!pw.classList.contains('has-pane')) pw.classList.toggle('sp-wide', innerWidth > 1200 && t.offsetWidth > tw.clientWidth + 1); }); });
/* 2026-12-09 a person in a panel, SM Customer cell style (30px, colour from the name length like the Claims list, so one person has one colour everywhere): initials circle, name, address below. Addresses are made up for the proposal. */
function person(name) {
  if (!name) return '—';
  var ini = name.split(' ').map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase();
  var mail = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ /g, '.') + '@giant';
  return '<span class="sp-person"><i class="t' + (name.length % 4) + '" aria-hidden="true">' + esc(ini) + '</i><span><b>' + esc(name) + '</b><small>' + esc(mail) + '</small></span></span>';
}
/* 2026-12-09 small person for a header line: 24px initials and name; the role and address are in the dark tooltip */
function personSm(name, role) {
  if (!name) return '';
  var ini = name.split(' ').map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase();
  var mail = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ /g, '.') + '@giant';
  return '<span class="sp-person sm" tabindex="0" data-tip="' + esc(role + ' · ' + mail) + '" aria-label="' + esc(role + ': ' + name) + '"><i class="t' + (name.length % 4) + '" aria-hidden="true">' + esc(ini) + '</i><b>' + esc(name) + '</b></span>';
}
/* 2026-12-09 nobody yet (Reviewed while waiting): dashed circle with a person outline, the text where the name goes. No name: the BRD does not say whether review goes to one person or a group. */
function personNone(text) {
  return '<span class="sp-person none"><i aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg></i><span><b>' + esc(text) + '</b></span></span>';
}
/* 2026-12-09 person with a date under the name (Uploaded, Reviewed) */
function personAt(name, line) {
  if (!name) return '—';
  var ini = name.split(' ').map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase();
  return '<span class="sp-person"><i class="t' + (name.length % 4) + '" aria-hidden="true">' + esc(ini) + '</i><span><b>' + esc(name) + '</b><small>' + esc(line) + '</small></span></span>';
}
/* 2026-12-09 a panel title cut at one line gets the dark tooltip with the whole title */
function clampTip() { [].forEach.call(document.querySelectorAll('.sp-pane-tt'), function (t) { if (t.scrollHeight > t.clientHeight + 1) t.setAttribute('data-tip', t.textContent); else t.removeAttribute('data-tip'); }); }
/* 2026-12-16 one model catalog for Service BOM and Documents (moved from bom.html; spec docs-applies-to-model-tree.md).
   Made up for the proposal: names, years, frame numbers (FR-0xx) and sizes. Whether the frame number identifies a BOM is open (ask Dylan). */
  var SZ_R = ['XS', 'S', 'M', 'ML', 'L', 'XL'], SZ_M = ['S', 'M', 'L', 'XL'], SZ_L = ['XXS', 'XS', 'S', 'M', 'L'], SZ_C = ['S', 'M', 'L', 'XL'];
  var CATALOG = [
    ['defy26p', 'Defy Advanced Pro 1 2026', 2026, 'Giant', 'Road', 'Endurance', SZ_R], ['defy26', 'Defy Advanced 2 2026', 2026, 'Giant', 'Road', 'Endurance', SZ_R],
    ['tcr', 'TCR Advanced Pro 1 2026', 2026, 'Giant', 'Road', 'Race', SZ_R], ['tcr26', 'TCR Advanced 2 2026', 2026, 'Giant', 'Road', 'Race', SZ_R],
    ['propel26', 'Propel Advanced 1 2026', 2026, 'Giant', 'Road', 'Aero', SZ_R],
    ['trance', 'Trance X 29 2 2026', 2026, 'Giant', 'Mountain', 'Trail', SZ_M], ['trance26', 'Trance X 29 1 2026', 2026, 'Giant', 'Mountain', 'Trail', SZ_M],
    ['anthem26', 'Anthem Advanced 29 2026', 2026, 'Giant', 'Mountain', 'Cross-country', SZ_M], ['talon', 'Talon 29 1 2026', 2026, 'Giant', 'Mountain', 'Hardtail', SZ_M],
    ['revolt', 'Revolt Advanced 1 2026', 2026, 'Giant', 'Gravel', 'Adventure', SZ_R], ['revolt26', 'Revolt 2 2026', 2026, 'Giant', 'Gravel', 'Adventure', SZ_R],
    ['escape', 'Escape 2 City Disc 2026', 2026, 'Giant', 'City', 'Fitness', SZ_C], ['fastroad26', 'FastRoad AR 2 2026', 2026, 'Giant', 'City', 'Fitness', SZ_C],
    ['avail26', 'Avail Advanced 1 2026', 2026, 'Liv', 'Road', 'Endurance', SZ_L], ['langma26', 'Langma Advanced 2 2026', 2026, 'Liv', 'Road', 'Race', SZ_L],
    ['intrigue26', 'Intrigue X 29 1 2026', 2026, 'Liv', 'Mountain', 'Trail', ['XS', 'S', 'M', 'L']], ['devote26', 'Devote Advanced 2026', 2026, 'Liv', 'Gravel', 'Adventure', SZ_L],
    ['defy25', 'Defy Advanced 2 2025', 2025, 'Giant', 'Road', 'Endurance', SZ_R], ['tcr25', 'TCR Advanced 1 2025', 2025, 'Giant', 'Road', 'Race', SZ_R],
    ['trance25', 'Trance X 29 2 2025', 2025, 'Giant', 'Mountain', 'Trail', SZ_M], ['avail25', 'Avail AR 2 2025', 2025, 'Liv', 'Road', 'Endurance', SZ_L],
    ['defy', 'Defy Advanced 3 2021', 2021, 'Giant', 'Road', 'Endurance', SZ_R], ['trance21', 'Trance 29 2 2021', 2021, 'Giant', 'Mountain', 'Trail', SZ_M],
    /* 2026-12-16 added for Documents (made up, no Service BOM): SB-26-014 also covers the Defy Advanced 2 2021; older documents name 2024 and 2025 models */
    ['defy21b', 'Defy Advanced 2 2021', 2021, 'Giant', 'Road', 'Endurance', SZ_R], ['defy24', 'Defy Advanced 2 2024', 2024, 'Giant', 'Road', 'Endurance', SZ_R],
    ['tcr24', 'TCR Advanced Pro 1 2024', 2024, 'Giant', 'Road', 'Race', SZ_R], ['tcr25p', 'TCR Advanced Pro 1 2025', 2025, 'Giant', 'Road', 'Race', SZ_R]
  ].map(function (c, i) { return { id: c[0], name: c[1], year: c[2], brand: c[3], cat: c[4], type: c[5], sizes: c[6], group: c[4] + ' · ' + c[5], frame: 'FR-' + ('00' + (i + 1)).slice(-3), img: c[0] === 'defy' ? 'assets/defy.webp' : '' }; });
/* Models that have a Service BOM, and the part numbers on it (every revision, alternatives too). Documents search reads them.
   Service BOM keeps its changes in this tab (bm-state-v2); without them these are the sample BOMs in bom.html. */
var BOM0 = { defy: ['1520-R29R-0001', '152A-11SP12-01', '152C-ACCESO-02', '152A-1971BK-01', '152A-R29R12-01', '1510-RD01F-0001', '1220-FC4700A02', '1250-X10NPB-04', '1529-165DQ2-03', '1520-M629R-0001'],
  defy25: ['1520-R29R-0001', '152A-11SP12-01', '152C-ACCESO-02', '152A-1971BK-01', '152A-R29R12-01', '1510-RD01F-0001', '1220-FC4700A02', '1250-X10NPB-04'], defy24: ['1520-R29R-0001', '152A-11SP12-01', '152A-1971BK-01', '152A-R29R12-01', '1510-RD01F-0001', '1220-FC4700A02', '1250-X10NPB-04'],
  tcr: ['1220-FC4700A02', '1250-X10NPB-04', '1510-RD01F-0001'], trance: ['1520-M629R-0001', '1529-165DQ2-04', '1529-165DQ2-03', '1250-X10NPB-04'] };
var bomSaved = function () { try { return JSON.parse(sessionStorage.getItem('bm-state-v2') || 'null'); } catch (e) { return null; } };
var bomIds = function () { var s = bomSaved(), ids = Object.keys(BOM0); (s || []).forEach(function (m) { if (ids.indexOf(m.id) < 0) ids.push(m.id); }); return ids; };
var bomCodes = function (id) { var s = bomSaved(), m = s && s.filter(function (x) { return x.id === id; })[0]; if (!m) return BOM0[id] || [];
  var c = [], add = function (x) { if (x && c.indexOf(x) < 0) c.push(x); }; m.revs.forEach(function (r) { (r.lines || []).forEach(function (l) { add(l[1]); }); Object.keys(r.subs || {}).forEach(function (k) { (r.subs[k] || []).forEach(function (a) { add(a[0]); }); }); }); return c; };
/* 2026-12-16 which models carry each e-bike component (made up for the proposal; matches GD-0241 SyncDrive Pro = Trance 2026 and SB-26-009 EnergyPak = Trance 2025–2026).
   Firmware search uses it to find releases by model. Firmware itself stays defined by product and hardware, not by model. */
var PARTS_ON = { 'SyncDrive Pro motor': ['trance', 'trance26'], 'RideControl Go': ['trance', 'trance26', 'trance25'], 'EnergyPak battery': ['trance', 'trance26', 'trance25'] };
/* the bike on a claim: every claim in the prototype shows the sample 21-Defy Advanced 3 (ticket.html SAMPLE) */
var claimBike = function (id) { return id ? 'defy' : ''; };
window.SP = { CATALOG: CATALOG, catOf: function (id) { return CATALOG.filter(function (c) { return c.id === id; })[0]; }, bomIds: bomIds, bomCodes: bomCodes, claimBike: claimBike, PARTS_ON: PARTS_ON, pane: pane, moreList: moreList, esc: esc, fitCols: fitCols, person: person, personSm: personSm, personAt: personAt, personNone: personNone, clampTip: clampTip, PARTS: PARTS, PM: PM, WH: WH, img: img, avail: avail, total: total, partCell: partCell, stockTag: stockTag, dialog: dialog, need: need, toast: toast, seg: seg, radio: radio, role: function () { return window.SP_NAV.getRole(); } };
  document.documentElement.classList.add('sp-page-root');
  document.addEventListener('DOMContentLoaded', function () { document.body.classList.add('sp-page'); });
  /* 2026-12-08 title-row View as removed: it is in the account menu now (nav.js). */
})();

/* ===== 2026-12-08 Header filters and sort for module tables (Firmware, Admin), same controls as the Claims list:
   filter = slider icon in the header, multi-select with "All …" first and a count per value, stays open while ticking,
   label shows the value or "2 roles", ✕ clears. A column with one value only gets no filter.
   sort = arrows in the header, click flips the order.
   Usage: var H = SP.headTable(render);  H.on.k (array), H.sort = { k, dir }.
          H.th('k', { label, all, many, rows, get })  /  H.sortTh('k', 'Label')  /  H.apply(rows, { k: getter }, { k: sortValue })
   Delete this block (and the calls) to roll back. ===== */
(function () {
  var esc = window.SP.esc;
  var I_FL = '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h3.5M11.5 8H21"></path><circle cx="9" cy="8" r="2.5"></circle><path d="M3 16h9.5M17.5 16H21"></path><circle cx="15" cy="16" r="2.5"></circle></svg>';
  var I_X = '<svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>';
  var I_SORT = '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path class="u" d="m7 10 5-5 5 5"></path><path class="d" d="m7 14 5 5 5-5"></path></svg>';
  window.SP.headTable = function (render) {
    var H = { on: {}, sort: {}, defs: {} }, menu = null, open = null;
    function vals(k) { var d = H.defs[k], v = []; d.rows().forEach(function (r) { var x = d.get(r); if (v.indexOf(x) < 0) v.push(x); }); return d.order ? d.order.filter(function (x) { return v.indexOf(x) > -1; }) : v.sort(); }
    H.th = function (k, d) {
      H.defs[k] = d; var on = H.on[k] = (H.on[k] || []).filter(function (x) { return vals(k).indexOf(x) > -1; });
      var vs = vals(k);
      if (vs.length < 2) return '<th>' + esc(d.label) + '</th>';
      var lab = !on.length ? d.label : on.length === 1 ? on[0] : on.length + ' ' + d.many;
      return '<th><div class="ph-dd"><button type="button" class="th-filter' + (on.length ? ' on' : '') + '" id="hf-' + k + '" data-hf="' + k + '" aria-haspopup="true" aria-expanded="' + (open === k) + '" aria-controls="hfMenu"><span>' + esc(lab) + '</span>' + I_FL + '</button>' +
        '<button type="button" class="ph-x" data-hfx="' + k + '" aria-label="Clear ' + esc(d.label.toLowerCase()) + ' filter"' + (on.length ? '' : ' hidden') + '>' + I_X + '</button></div></th>';
    };
    H.sortTh = function (k, label, cls) {
      var dir = H.sort.k === k ? H.sort.dir : null;
      return '<th' + (cls ? ' class="' + cls + '"' : '') + ' aria-sort="' + (dir === 'asc' ? 'ascending' : dir === 'desc' ? 'descending' : 'none') + '"><button type="button" class="th-sort" data-hs="' + k + '">' + esc(label) + I_SORT + '</button></th>';
    };
    H.apply = function (rows, get, sortVal) {
      var out = rows.filter(function (r) { return Object.keys(get).every(function (k) { var on = H.on[k] || []; return !on.length || on.indexOf(get[k](r)) > -1; }); });
      var k = H.sort.k; if (k && sortVal[k]) { var s = H.sort.dir === 'asc' ? 1 : -1; out = out.slice().sort(function (a, b) { var x = sortVal[k](a), y = sortVal[k](b); return x < y ? -s : x > y ? s : 0; }); }
      return out;
    };
    H.active = function () { return Object.keys(H.on).some(function (k) { return H.on[k].length; }); };
    H.clear = function () { Object.keys(H.on).forEach(function (k) { H.on[k] = []; }); };
    function place() {
      if (!open) return; var b = document.getElementById('hf-' + open); if (!b) { close(); return; }
      var r = b.getBoundingClientRect(), vw = document.documentElement.clientWidth, vh = window.innerHeight, w = Math.min(260, vw - 24);
      menu.style.width = w + 'px'; menu.style.left = Math.max(12, Math.min(r.left - 10, vw - 12 - w)) + 'px';
      var h = menu.offsetHeight, up = vh - r.bottom - 12 < h && r.top > vh - r.bottom;
      menu.style.top = (up ? r.top - 6 - h : r.bottom + 6) + 'px';
    }
    function draw() {
      var d = H.defs[open], on = H.on[open], rows = d.rows();
      menu.setAttribute('aria-label', 'Filter by ' + d.label.toLowerCase());
      menu.innerHTML = '<li><label class="ph-opt"><input type="checkbox" value=""' + (on.length ? '' : ' checked') + '><span>' + esc(d.all) + '</span></label></li><li class="ph-sep" role="presentation"></li>' +
        vals(open).map(function (v) { var n = rows.filter(function (r) { return d.get(r) === v; }).length; return '<li><label class="ph-opt"><input type="checkbox" value="' + esc(v) + '"' + (on.indexOf(v) > -1 ? ' checked' : '') + '><span>' + esc(v) + '</span><i>' + n + '</i></label></li>'; }).join('');
    }
    function openM(k) {
      if (!menu) {
        menu = document.createElement('ul'); menu.className = 'ph-menu hf-menu'; menu.id = 'hfMenu'; menu.setAttribute('role', 'group'); menu.setAttribute('popover', 'manual');
        document.body.appendChild(menu);
        menu.addEventListener('change', function (e) {
          var v = e.target.value, k2 = open;
          H.on[k2] = !v ? [] : [].slice.call(menu.querySelectorAll('input:not([value=""])')).filter(function (x) { return x.checked; }).map(function (x) { return x.value; });
          if (H.on[k2].length >= vals(k2).length) H.on[k2] = [];
          render(); draw(); place();
          var again = [].slice.call(menu.querySelectorAll('input')).filter(function (x) { return x.value === v; })[0]; if (again) again.focus();
        });
        menu.addEventListener('keydown', function (e) {
          if (e.key === 'Escape') { e.preventDefault(); close(true); }
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); var all = [].slice.call(menu.querySelectorAll('input')), i = all.indexOf(document.activeElement); all[(i + (e.key === 'ArrowDown' ? 1 : all.length - 1)) % all.length].focus(); }
          if (e.key === 'Tab') close();
        });
      }
      open = k; draw();
      try { menu.showPopover(); } catch (x) {}
      render(); place();
      setTimeout(function () { var f = menu.querySelector('input:checked') || menu.querySelector('input'); if (f) f.focus(); }, 0);
    }
    function close(focus) {
      if (!open) return; var k = open; open = null;
      try { menu.hidePopover(); } catch (x) {}
      render();
      if (focus) { var b = document.getElementById('hf-' + k); if (b) b.focus(); }
    }
    document.addEventListener('click', function (e) {
      var t = e.target; if (!t.closest) return;
      var fb = t.closest('[data-hf]'); if (fb) { var k = fb.getAttribute('data-hf'); if (open === k) close(true); else openM(k); return; }
      var fx = t.closest('[data-hfx]'); if (fx) { var xk = fx.getAttribute('data-hfx'); H.on[xk] = []; render(); var nb = document.getElementById('hf-' + xk); if (nb) nb.focus(); return; }
      var sb = t.closest('[data-hs]'); if (sb) { var sk = sb.getAttribute('data-hs'); H.sort = { k: sk, dir: H.sort.k === sk && H.sort.dir === 'asc' ? 'desc' : H.sort.k === sk ? 'asc' : (H.defs['sort:' + sk] || 'desc') }; render(); var nsb = document.querySelector('[data-hs="' + sk + '"]'); if (nsb) nsb.focus(); }
    }, true);
    document.addEventListener('mousedown', function (e) { if (open && !menu.contains(e.target) && !(e.target.closest && e.target.closest('[data-hf]'))) close(); }, true);
    window.addEventListener('scroll', function (e) { if (open && !menu.contains(e.target)) place(); }, true);
    window.addEventListener('resize', place);
    return H;
  };
})();


/* ===== 2026-12-17 Revisions start collapsed (Candace: 「Revisions 不用再這麼明顯…按下去再展開，預設是合起來」).
   One line: Revisions · the revision you are looking at · the open revision as a link · N revisions ⌄. The row or the count opens the list.
   Used by Service BOM and Documents. Open state is kept per key for this page visit. Rollback: scratchpad/bak-1208f/*.before-1217 */
(function () {
  var OPEN = {}, n = 0;
  var CH = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"></path></svg>';
  /* o: { key, now: html of the revision you see, note: What changed as plain text (one line, cut with …), link: html of the open revision's link or '', count, list: html of the list } */
  window.SP.revSum = function (o) {
    var on = !!OPEN[o.key], id = 'sprv' + (++n);
    return '<div class="sp-rvs" data-rvk="' + window.SP.esc(o.key) + '"><span class="sp-rvk">Revisions</span><span class="sp-rvc">' + o.now + '</span>' + (o.note ? /* 2026-12-17 What changed, one line; the full text is in the open list */ '<span class="sp-rvn">' + window.SP.esc(o.note) + '</span>' : '') + (o.link || '') +
      '<button type="button" class="sp-rvt" aria-expanded="' + on + '" aria-controls="' + id + '">' + o.count + ' revision' + (o.count > 1 ? 's' : '') + CH + '</button></div>' +
      '<div class="sp-rvl" id="' + id + '"' + (on ? '' : ' hidden') + '>' + (o.list0 || '') + o.list + '</div>';
  };
  document.addEventListener('click', function (e) {
    var row = e.target.closest && e.target.closest('.sp-rvs'); if (!row) return;
    if (e.target.closest('a,button:not(.sp-rvt),input')) return; /* the open-revision link does its own thing */
    var t = row.querySelector('.sp-rvt'), l = document.getElementById(t.getAttribute('aria-controls')), on = t.getAttribute('aria-expanded') !== 'true';
    t.setAttribute('aria-expanded', String(on)); if (l) l.hidden = !on; OPEN[row.getAttribute('data-rvk')] = on;
  });
})();
