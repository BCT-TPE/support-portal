// Support Portal: shared top navigation (2026-11-19).
// Loaded by home.html, index.html and ticket.html so every page has the same header.
// Desktop (1201+): module links in the middle of the header. 1200 and below: a menu button left of the logo.
// Which links show depends on the role picked on Home (prototype only, saved in localStorage 'sp-role').
// Modules that are not designed yet show a toast instead of opening a page.
(function () {
  var ROLES = [
    { id: 'ops', name: 'Service Ops' },
    { id: 'quality', name: 'Quality' },
    { id: 'approver', name: 'Approver' },
    { id: 'finance', name: 'Finance' },
    { id: 'logistics', name: 'Parts & Logistics' },
    { id: 'bom', name: 'BOM owner' },
    { id: 'content', name: 'Content owner' },
    { id: 'admin', name: 'Admin' },
    { id: 'dealer', name: 'Dealer' }
  ];
  var ITEMS = [
    { id: 'home', label: 'Home', href: 'home.html' },
    { id: 'claims', label: 'Claims', href: 'index.html' },
    { id: 'bom', label: 'Service BOM', href: 'bom.html' },
    { id: 'parts', label: 'Parts', href: 'parts.html' },
    { id: 'docs', label: 'Documents', href: 'docs.html' },
    { id: 'fw', label: 'Firmware', href: 'firmware.html' },
    { id: 'admin', label: 'Admin', href: 'admin.html' }
  ];
  // Dealer visibility follows Q1 and Q8 (not confirmed): no BOM and stock pages for dealers.
  var SHOW = {
    dealer: ['home', 'claims', 'docs', 'fw'],
    admin: ['home', 'claims', 'bom', 'parts', 'docs', 'fw', 'admin']
  };
  var DEFAULT = ['home', 'claims', 'bom', 'parts', 'docs', 'fw'];

  // ?as=<role> in the address picks the role too (handy for sharing a link to one role's view).
  (function () { var m = /[?&]as=([a-z]+)/.exec(location.search); if (m) { try { localStorage.setItem('sp-role', m[1]); } catch (e) {} } })();
  function getRole() { var r = null; try { r = localStorage.getItem('sp-role'); } catch (e) {} return ROLES.some(function (x) { return x.id === r; }) ? r : 'ops'; }
  function setRole(r) { try { localStorage.setItem('sp-role', r); } catch (e) {} }
  window.SP_NAV = { roles: ROLES, items: ITEMS, getRole: getRole, setRole: setRole, visible: function (r) { return SHOW[r] || DEFAULT; }, render: function () { render(); } };

  /* 2026-12-09 work waiting for this role on Documents and Firmware (Approver: sent for review, Content owner: returned).
     One source for the row dots, the "need your review" line and the bell. Read state shares the bell's store ('wc-msg-read-v1', ids 'w:<key>');
     opening the item, or acting on it, marks it read. The 'sp-work' event tells the bell to recount. */
  var WORK = {
    approver: [
      { k: 'TQ-2026-1', page: 'docs', id: 'TQ-2026', rev: 'Rev 1', t: 'Torque values 2026', what: 'Sent for review', who: 'Jack Kirby', when: '1 day ago' },
      { k: 'GD-0241-2', page: 'docs', id: 'GD-0241', rev: 'Rev 2', t: 'SyncDrive Pro motor: firmware update with the service tool', what: 'Sent for review', who: 'Jack Kirby', when: '1 day ago' }, /* 2026-12-09 sample with several changed fields */
      { k: 'MAN-0412-7', page: 'docs', id: 'MAN-0412', rev: 'Rev 7', t: 'Defy service manual 2026', what: 'Sent for review', who: 'Anna Kovács', when: '2 days ago' },
      /* 2026-12-15 Service BOM work (same sample as bom.html): the BOM revision sent for review */
      { k: 'BOM-defy-D', page: 'bom', href: 'bom.html#defy', id: 'Defy Advanced 3 2021', rev: 'Rev D', t: 'R.Hub R29-R is obsolete. Approve the M629-R hub as its alternative.', what: 'Sent for review', who: 'Dániel Horváth', when: '1 day ago' },
      { k: 'SDP-113', page: 'fw', id: 'SDP-113', rev: '1.13', t: 'SyncDrive Pro motor 1.13', what: 'Sent for review', who: 'Jack Kirby', when: '1 day ago' }
    ],
    /* 2026-12-15 BOM owner: the BOM revision returned by the reviewer (bom.html TCR Rev B) */
    bom: [
      { k: 'BOM-tcr-B', page: 'bom', href: 'bom.html#tcr', id: 'TCR Advanced Pro 1 2026', rev: 'Rev B', t: 'Quantity on the chainwheel line is 0.', what: 'Returned', who: 'Gábor Tóth', when: '4 days ago' }
    ],
    content: [
      { k: 'GD-0207-4', page: 'docs', id: 'GD-0207', rev: 'Rev 4', t: 'Freehub service guide R29-R', what: 'Returned', who: 'Gábor Tóth', when: '5 days ago' },
      { k: 'EPB-33', page: 'fw', id: 'EPB-33', rev: 'BMS 3.3', t: 'EnergyPak battery BMS 3.3', what: 'Returned', who: 'Gábor Tóth', when: '1 week ago' }
    ]
  };
  var WK = 'wc-msg-read-v1';
  function wRead() { try { return JSON.parse(localStorage.getItem(WK) || '[]') || []; } catch (e) { return []; } }
  window.SP_WORK = {
    list: function () { return (WORK[getRole()] || []).slice(); },
    isRead: function (k) { return wRead().indexOf('w:' + k) > -1; },
    read: function (k) { var a = wRead(); if (a.indexOf('w:' + k) < 0) { a.push('w:' + k); try { localStorage.setItem(WK, JSON.stringify(a)); } catch (e) {} } try { window.dispatchEvent(new Event('sp-work')); } catch (e) {} }
  };

  var ICON = {
    menu: '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"></path></svg>',
    /* 2026-12-15 Candace: the assistant uses Gina's Thought avatar (from gina-ui assets/gina-thought-96.webp). Old sparkle icon: bak-1208f/nav.js.before-thought */
    ai: '<img class="sp-aiimg" src="assets/ai-thought.webp" alt="" aria-hidden="true">'
  };

  var CSS =
    '.sp-nav{grid-column:2;grid-row:1;display:flex;align-items:center;gap:4px;font-family:var(--font-sans)}' +
    '.sp-nav a{position:relative;display:inline-flex;align-items:center;height:40px;padding:0 12px;border-radius:var(--radius-sm);font-size:var(--text-md);font-weight:500;color:var(--ink-body);text-decoration:none;white-space:nowrap}' +
    '.sp-nav a:hover{background:var(--surface-icon-hover);color:var(--ink-strong)}' +
    '.sp-nav a[aria-current="page"]{color:var(--brand-text);font-weight:600}' +
    '.sp-nav a[aria-current="page"]::after{content:"";position:absolute;left:12px;right:12px;bottom:0;height:2px;border-radius:var(--radius-xs);background:var(--brand)}' + /* 2026-12-08 was bottom:-12px (header edge, 20px below the text); now 8px below the text */
    '.sp-menu-btn{display:none}' +
    '.top .sp-ai{border-color:transparent;box-shadow:none;background:transparent;color:var(--brand)}' + /* 2026-12-15 Candace: no outline around the Thought avatar */
    '.top .sp-ai:hover{background:var(--surface-active)}' +
    '.sp-aiimg{width:24px;height:24px;flex:none;object-fit:contain;display:block}' +
    '.top .me .round.sp-ai,.top .me .round.mi-btn{width:34px;height:34px;min-width:34px}' + /* 12/15 Candace: AI, bell, week and avatar all 34px */
    '.top .sp-ai .sp-aiimg{width:34px;height:34px}' +
    '.sp-pop .sp-ai-row .sp-aiimg{width:22px;height:22px}' +
    '.sp-pop{position:fixed;z-index:1200;min-width:240px;padding:6px;border:1px solid var(--line);border-radius:var(--radius-lg);background:var(--surface);box-shadow:var(--shadow-menu);font-family:var(--font-sans)}' +
    '.sp-pop a,.sp-pop button{display:flex;align-items:center;gap:10px;width:100%;min-height:40px;padding:0 12px;border:0;border-radius:var(--radius-sm);background:none;font-size:var(--text-md);color:var(--ink-strong);text-decoration:none;text-align:left}' +
    '.sp-pop a:hover,.sp-pop button:hover{background:var(--surface-muted)}' +
    '.sp-pop a[aria-current="page"]{color:var(--brand-text);font-weight:600;background:var(--surface-active)}' +
    '.sp-navopen .mi-tip{display:none!important}' +
    '.sp-pop .sp-sep{height:1px;margin:6px 4px;background:var(--line-divider)}' +
    '.sp-pop .sp-ai-row{color:var(--brand-text)}' +
    '@media (max-width:1200px){' +
      '.sp-nav{display:none}' +
      '.top{grid-template-columns:auto auto 1fr!important}' +
      '.top .sp-menu-btn{display:inline-flex;grid-column:1;grid-row:1}' +
      '.top>.logo{grid-column:2;grid-row:1}' +
      '.top>.me{grid-column:3!important;grid-row:1}' +
    '}' +
    '@media (max-width:770px){' +
      '.top{gap:8px!important}' +
      '.top>.logo{width:104px;height:auto}' +
      '.top .sp-ai{display:none}' +
    '}';

  function page() {
    var f = (location.pathname.split('/').pop() || '').toLowerCase();
    var map = { 'home.html': 'home', 'bom.html': 'bom', 'parts.html': 'parts', 'docs.html': 'docs', 'firmware.html': 'fw', 'admin.html': 'admin' };
    if (map[f]) return map[f];
    if (f === 'index.html' || f === 'ticket.html' || f === '') return 'claims';
    return '';
  }
  function toast(msg, kind, act) {
    if (window.tkToast) { window.tkToast(msg, kind); return; }
    var el = document.getElementById('wc-toast');
    if (!el) {
      el = document.createElement('div'); el.id = 'wc-toast'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
      el.style.cssText = /* 2026-12-08 above dialogs (1100) and the AI panel (1150) */ 'position:fixed;z-index:1160;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:10px;width:max-content;max-width:min(560px,calc(100vw - 32px));padding:10px 16px;border:1px solid var(--warn-line);border-radius:var(--radius-md);background:var(--warn-bg);color:var(--warn-text);box-shadow:var(--shadow-menu);font:500 var(--text-md)/1.4 Manrope,"Noto Sans TC",-apple-system,sans-serif';
      document.body.appendChild(el);
    }
    el.style.zIndex = '1160'; /* the page's own draft toast reuses this id at 500 */
    var hd = document.querySelector('header.top');
    el.style.top = (Math.max(12, hd ? hd.getBoundingClientRect().bottom : 64) + 12) + 'px';
    var ok = kind === 'ok';
    el.style.borderColor = ok ? 'var(--line)' : 'var(--warn-line)'; el.style.background = ok ? 'var(--surface)' : 'var(--warn-bg)'; el.style.color = ok ? 'var(--ink-strong)' : 'var(--warn-text)';
    el.innerHTML = ok ? '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none;color:var(--ok)"><circle cx="12" cy="12" r="9"></circle><path d="m8 12.5 2.7 2.7L16 9.8"></path></svg><span></span>'
      : '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none"><path d="M12 4 3 20h18L12 4z"></path><path d="M12 10v4M12 17h.01"></path></svg><span></span>';
    el.lastChild.textContent = msg;
    /* 2026-12-16 an action after the message (Documents: Next to review). Same as a link in a sentence: brand, bold, underlined. */
    if (act) { var ab = document.createElement('button'); ab.type = 'button'; ab.textContent = act.label; ab.style.cssText = 'flex:none;padding:0;border:0;background:none;font:inherit;font-weight:600;color:var(--brand-text);text-decoration:underline;cursor:pointer'; ab.addEventListener('click', function () { el.remove(); act.fn(); }); el.appendChild(ab); }
    clearTimeout(window.__wcToastT); window.__wcToastT = setTimeout(function () { var e = document.getElementById('wc-toast'); if (e) e.remove(); }, act ? 7000 : 4000);
  }
  window.SP_NAV.toast = toast;
  function notYet(label) { toast(label + ' is not designed yet.'); }
  window.SP_NAV.notYet = notYet;

  function links(cls) {
    var role = getRole(), show = window.SP_NAV.visible(role), cur = page();
    return ITEMS.filter(function (it) { return show.indexOf(it.id) > -1; }).map(function (it) {
      return '<a class="' + cls + '" href="' + (it.href || '#') + '" data-sp="' + it.id + '"' + (it.id === cur ? ' aria-current="page"' : '') + '>' + it.label + '</a>';
    }).join('');
  }

  function closePop(back) {
    var p = document.querySelector('.sp-pop'); if (!p) return;
    p.remove(); document.documentElement.classList.remove('sp-navopen');
    var b = document.querySelector('.sp-menu-btn'); if (b) { b.setAttribute('aria-expanded', 'false'); if (back) b.focus(); }
  }
  function openPop(btn) {
    if (document.querySelector('.sp-pop')) { closePop(); return; }
    var p = document.createElement('div');
    p.className = 'sp-pop'; p.id = 'sp-pop'; p.setAttribute('role', 'menu'); p.setAttribute('aria-label', 'Go to');
    p.innerHTML = links('') + '<div class="sp-sep" role="presentation"></div><button type="button" class="sp-ai-row" data-sp-ai>' + ICON.ai + 'Ask the assistant</button>';
    document.body.appendChild(p); document.documentElement.classList.add('sp-navopen'); // tip cards wait until the menu closes
    var r = btn.getBoundingClientRect();
    p.style.left = Math.max(8, r.left) + 'px'; p.style.top = (r.bottom + 8) + 'px';
    btn.setAttribute('aria-expanded', 'true');
    var first = p.querySelector('a'); if (first) first.focus({ focusVisible: false });
  }

  function render() {
    var top = document.querySelector('header.top'); if (!top) return;
    var logo = top.querySelector('.logo'), me = top.querySelector('.me');
    var nav = top.querySelector('.sp-nav');
    if (!nav) {
      nav = document.createElement('nav'); nav.className = 'sp-nav'; nav.setAttribute('aria-label', 'Main');
      if (logo) logo.insertAdjacentElement('afterend', nav); else top.appendChild(nav);
      var mb = document.createElement('button');
      mb.type = 'button'; mb.className = 'round sp-menu-btn'; mb.setAttribute('aria-label', 'Menu'); mb.setAttribute('aria-haspopup', 'menu'); mb.setAttribute('aria-expanded', 'false'); mb.setAttribute('aria-controls', 'sp-pop');
      mb.innerHTML = ICON.menu;
      top.insertBefore(mb, top.firstChild);
      if (me && !me.querySelector('.sp-ai')) {
        var ai = document.createElement('button');
        ai.type = 'button'; ai.className = 'round sp-ai'; ai.setAttribute('aria-label', 'Ask the assistant'); ai.setAttribute('data-tip', 'Ask the assistant'); ai.setAttribute('data-sp-ai', '');
        ai.innerHTML = ICON.ai;
        me.insertBefore(ai, me.firstChild);
      }
      if (!document.getElementById('sp-nav-css')) { var st = document.createElement('style'); st.id = 'sp-nav-css'; st.textContent = CSS; document.head.appendChild(st); }
    }
    nav.innerHTML = links('');
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    var mb = t.closest && t.closest('.sp-menu-btn');
    if (mb) { openPop(mb); return; }
    var aib = t.closest && t.closest('[data-sp-ai]');
    if (aib) { closePop(); window.SP_NAV.askAI(aib.closest('.hp-sugg') ? aib.textContent : ''); return; }
    var a = t.closest && t.closest('a[data-sp]');
    if (a) {
      var it = ITEMS.filter(function (x) { return x.id === a.getAttribute('data-sp'); })[0];
      if (it && !it.href) { e.preventDefault(); closePop(); notYet(it.label); return; }
    }
    if (!(t.closest && t.closest('.sp-pop'))) closePop();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.querySelector('.sp-pop')) closePop(true); });
  window.addEventListener('resize', function () { closePop(); });
  // The header is sticky, so the menu stays under its button while the page scrolls; it does not need to close.


  // ===== AI assistant panel (2026-11-19) =====
  // Read-only: answers cite their sources, say when data is old or missing, and never change anything.
  // Answers are scripted for the prototype; they use the same sample data as the pages they link to.
  var AI_SUGG = {
    ops: ['Which unassigned claims are oldest?', 'Has TK-26-11-512A been claimed before?', 'What can replace the R29-R rear hub?'],
    quality: ['Find the freehub service guide', 'What can replace the R29-R rear hub?', 'Has TK-26-11-512A been claimed before?'],
    approver: ['Summarise TK-26-11-512A', 'What can replace the R29-R rear hub?', 'How many credits are waiting for approval?'],
    finance: ['How many credits are waiting for approval?', 'Summarise TK-26-11-512A', 'Which claims failed to post in ERP?'],
    logistics: ['Is the M629-R hub in stock?', 'What can replace the R29-R rear hub?', 'Which returns are late?'],
    bom: ['What can replace the R29-R rear hub?', 'Which BOMs use the R29-R hub?', 'Find the freehub service guide'],
    content: ['Which firmware is in pilot?', 'Find the freehub service guide', 'Which documents were withdrawn?'],
    admin: ['Which claims failed to post in ERP?', 'Who can download pilot firmware?', 'Show claims from all stores'],
    dealer: ['Where is my claim TK-26-11-512A?', 'Find the freehub service guide', 'Show claims from all stores']
  };
  function aiAnswer(q) {
    var t = q.toLowerCase(), role = getRole(), C = window.SP_CLAIMS;
    var src = function (label, href, meta) { return { l: label, h: href, m: meta }; };
    var SER = 'On the frame, under the bottom bracket.';
    if (role === 'dealer' && /all stores|other store|every store/.test(t)) return { refuse: true, html: aiE(AI_I.lock, 'Only claims from GOS store 1 are shown.', 'Your access decides what I can search.', '<a class="ai-btn" href="index.html">Show my claims</a>') };
    /* 2026-12-15 the three follow-ups under the rear hub answer (spec ai-followups-warranty.md) */
    if (/rounded|ratchet/.test(t) && role !== 'dealer') return { html: aiFollow('teeth') };
    if (/torque/.test(t) && role !== 'dealer') return { html: aiFollow('torque') };
    if (/hungarian/.test(t) && role !== 'dealer') return { html: aiFollow('hu') };
    /* 2026-12-15 A+B: rear hub repair question. Without a serial, ask for it first (BRD: ask when information is missing). */
    if (role !== 'dealer' && (aiPending === 'hub' || /grind|skip|slip/.test(t))) {
      var ser = /\b(?=[a-z0-9]*\d)(?=[a-z0-9]*[a-z])[a-z0-9]{7,12}\b/i.exec(q);
      /* the sample serial is a chip: clicking it sends it (prototype only) */
      if (!ser) { aiPending = 'hub'; return { ask: true, html: aiE(AI_I.bike, 'Which bike? Enter the serial number.', SER, '<button type="button" data-ai-q>G7GF06144</button>') }; }
      aiPending = '';
      if (ser[0].toUpperCase() === 'G7GF06144') return { rich: true, p: [], s: [] };
      aiPending = 'hub';
      return { none: true, html: aiE(AI_I.search, 'Serial ' + ser[0].toUpperCase() + ' is not in the product registry.', SER, '<button type="button" data-ai-focus>Try again</button>') };
    }
    if (/512a/.test(t)) {
      if (role === 'dealer') return { html: '<div class="ai-card"><div class="ai-tk"><div class="ai-tkh"><b>TK-26-11-512A</b>' + aiTag('With Giant · not picked up', 'info') + '</div><span>Submitted Nov 03, 2026' + aiN('tk512', 1) + '</span></div>' +
        '<div class="ai-tkn">' + aiTag('Receipt needed', 'warn') + '<a class="ai-btn" href="ticket.html?id=TK-26-11-512A&amp;phase=0">Add in conversation</a></div></div>' +
        aiSrcs([['tk512', 'Claim TK-26-11-512A', 'Updated today']]) + AI_FB };
      return { html: '<div class="ai-card"><div class="ai-tk"><div class="ai-tkh"><b>TK-26-11-512A</b>' + aiTag('Verification &amp; Judgement', 'info') + '</div>' +
        '<span>No owner · <em class="ai-late">Due Nov 17 · Overdue</em>' + aiN('tk512', 1) + '</span><span>Rear hub noise · GOS store 1 · Defy Advanced 3 2021</span></div>' +
        '<div class="ai-tkn">' + aiTag('Receipt missing', 'warn') + aiTag('Possible duplicate', 'warn') + aiTag('BOM Rev C locked') + '</div>' +
        '<div class="ai-read"><b>My reading:</b> likely the freehub body. Same symptom as SB-26-014. Quality should confirm.' + aiN('tk512', 1) + aiN('sbd', 2) + '</div>' +
        '<div class="ai-tkn"><a class="ai-btn" href="ticket.html?id=TK-26-11-512A&amp;phase=0">Open claim</a></div></div>' +
        aiSrcs([['tk512', 'Claim TK-26-11-512A', 'Updated today'], ['sbd', 'Bulletin SB-26-014', 'Rev 1 · Oct 28, 2026']]) + AI_FB };
    }
    if (/substitut|replace|r29|which boms|alternative/.test(t)) return { html: '<div class="ai-card">' + aiTop('R29-R is obsolete. Its alternative is in review.' + aiN('bomd', 1), 'Defy Advanced 3 2021 · Rev C released, Rev D in review') + aiHubRows(1) + '</div>' +
      aiSrcs([['bomd', 'Service BOM Defy Advanced 3 2021 · Rev D', 'In review · Rev C released']]) + AI_FB };
    if (/m629|stock|available|warehouse/.test(t)) return { stale: true, html: '<div class="ai-card">' + aiTop('None available in Europe. 40 expected in EU Central on Dec 04.' + aiN('pm629', 1), 'R.Hub M629-R · 1520-M629R-0001') +
      '<div class="ai-tblw"><div class="ai-stale">' + AI_I.warn + 'Stock from 07:40 · inventory not responding</div><table class="ai-tbl"><thead><tr><th>Warehouse</th><th class="n">Available</th><th>Expected</th></tr></thead><tbody>' +
      '<tr><td>EU Central</td><td class="n">0</td><td>40 on Dec 04</td></tr><tr><td>EU West</td><td class="n">0</td><td>—</td></tr><tr><td>Taiwan HQ</td><td class="n">100</td><td>—</td></tr></tbody></table></div>' +
      '<div class="ai-foot">Do not promise a date from it.</div></div>' + aiSrcs([['pm629', 'Parts · 1520-M629R-0001', 'Data from 07:40']]) + AI_FB };
    // Dealers only see dealer-shared documents, so the internal guide GD-0207 is left out of their answer (2026-11-26).
    if (/manual|guide|freehub|document|withdrawn/.test(t) && role === 'dealer') return { html: '<div class="ai-card">' + aiTop('Use bulletin SB-26-014.' + aiN('sbd', 1)) +
      aiRow({ doc: 'sbd', t: 'Freehub skips under load', sub: 'SB-26-014 · Bulletin · Rev 1', sub2: 'Covers Defy Advanced 3 and Defy Advanced 2 2021', right: aiTag('Published', 'ok') }) +
      '<div class="ai-foot">Full guide is for Giant staff. Ask Service Ops if this does not fix it.</div></div>' + aiSrcs([['sbd', 'Bulletin SB-26-014', 'Rev 1 · Oct 28, 2026']]) + AI_FB };
    if (/manual|guide|freehub|document|withdrawn/.test(t)) return { html: '<div class="ai-card">' + aiTop('GD-0207 Rev 3 is the current freehub guide.' + aiN('gd0207', 1)) +
      aiRow({ doc: 'gd0207', t: 'Freehub service guide R29-R', sub: 'GD-0207 · Rev 3 · Rev 4 returned', right: aiTag('Published', 'ok') }) +
      aiRow({ doc: 'sbd', t: 'Freehub skips under load', sub: 'SB-26-014 · Bulletin · Rev 1', right: aiTag('Published', 'ok') }) +
      aiRow({ doc: 'gd0150', cls: 'gone', t: 'Hydraulic brake bleeding', sub: 'GD-0150 · Rev 4 · Sep 30, 2026', right: aiTag('Withdrawn'), aria: 'Hydraulic brake bleeding, withdrawn Sep 30, 2026. Open to see why' }) + '</div>' +
      aiSrcs([['gd0207', 'Guide GD-0207 · Rev 3', 'Published Jun 02, 2026'], ['sbd', 'Bulletin SB-26-014', 'Rev 1 · Oct 28, 2026']]) + AI_FB };
    if (/firmware|pilot|download/.test(t)) {
      var fr = function (n, sub, tag, c) { return aiRow({ doc: 'fw', ic: AI_I.chip, t: n, sub: sub, right: aiTag(tag, c) }); };
      return { html: '<div class="ai-card">' + (role === 'dealer' ? aiTop('Your store can download 3 releases.' + aiN('fw', 1)) + fr('SyncDrive Pro 1.12', 'Motor', 'Available', 'ok') + fr('RideControl Go 2.3.0', 'Display', 'Available', 'ok') + fr('EnergyPak BMS 3.2', 'Battery', 'Available', 'ok') + fr('RideControl Go 2.4.1', 'Display · Not for your store', 'Pilot', 'info')
        : aiTop('1 release in pilot, 1 withdrawn.' + aiN('fw', 1)) + fr('RideControl Go 2.4.1', 'Display', 'Pilot · 12 stores', 'info') + fr('SyncDrive Pro 1.11', 'Cold-start fault, use 1.12', 'Withdrawn') + fr('SyncDrive Pro 1.12', 'Motor', 'Available', 'ok')) + '</div>' +
        aiSrcs([['fw', 'Firmware', 'Release list']]) + AI_FB };
    }
    if (/unassigned|oldest/.test(t) && C && window.TG_OWNERS) {
      var un = C.filter(function (c) { return c[1] === 0 && !window.TG_OWNERS.ownerOf(c[0], c[1]); }).sort(function (a, b) { return new Date(a[5]) - new Date(b[5]); });
      var NOW = new Date(2026, 10, 19); /* the list snapshot date (claims-data.js) */
      return { html: '<div class="ai-card">' + aiTop(un.length + ' claims have no owner.' + aiN('cl', 1), 'Oldest first · Verification &amp; Judgement') +
        un.slice(0, 3).map(function (c) { AI_DOC['tk:' + c[0]] = { id: c[0], pg: '', url: 'ticket.html?id=' + c[0] + '&phase=0' }; var d = Math.round((NOW - new Date(c[5])) / 864e5), late = c[6] !== '—' && new Date(c[6]) < NOW;
          return aiRow({ doc: 'tk:' + c[0], ic: AI_I.claim, t: c[0], sub: c[2] + ' · ' + c[5], right: '<span class="ai-days' + (late ? ' late' : '') + '">' + d + ' days</span>', aria: c[0] + ', ' + c[2] + ', ' + d + ' days' + (late ? ', overdue' : '') + '. Open claim' }); }).join('') +
        '<a class="ai-all" href="index.html?ids=' + un.map(function (c) { return c[0]; }).join(',') + '&amp;using=' + encodeURIComponent('claims with no owner') + '">Show all ' + un.length + '</a></div>' +
        aiSrcs([['cl', 'Claims list', 'Updated today']]) + AI_FB };
    }
    if (/credit|erp|post/.test(t) && C) {
      var wl = C.filter(function (c) { return c[4].indexOf('credit awaiting approval') > -1; }), el = C.filter(function (c) { return c[4].indexOf('Approved, awaiting ERP') > -1; });
      var blk = function (l, n, txt, using) { return '<a class="ai-num" href="index.html?ids=' + l.map(function (c) { return c[0]; }).join(',') + '&amp;using=' + encodeURIComponent(using) + '"><b>' + n + '</b><span>' + txt + '</span></a>'; };
      return { html: '<div class="ai-nums">' + blk(wl, wl.length, 'credits waiting for approval', 'credits waiting for approval') + blk(el, el.length, 'approved, not confirmed by ERP', 'credits not confirmed by ERP') + '</div>' +
        aiSrcs([['cl', 'Claims list', 'Updated today'], ['err', 'Admin · Integration errors', '']]) + AI_FB };
    }
    return { none: true, html: aiE(AI_I.search, 'No reliable answer in your sources.', 'Try one of these, or ask Service Ops in the claim conversation.', '<button type="button" data-ai-q>Ask about TK-26-11-512A</button><button type="button" data-ai-q>R29-R alternatives</button><button type="button" data-ai-q>Firmware for my store</button>') };
  }
  var AI_CSS =
    '.sp-aip{position:fixed;top:0;right:0;bottom:0;z-index:1150;width:min(420px,100vw);display:flex;flex-direction:column;background:var(--surface);border-left:1px solid var(--line);box-shadow:var(--shadow-dialog);font-family:var(--font-sans);color:var(--ink-strong)}' +
    '.sp-aih{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line-divider)}' +
    '.sp-aih h2{margin:0;font-size:var(--text-lg);font-weight:600}' +
    '.sp-aih .x{margin-left:auto;width:36px;height:36px;border:0;border-radius:var(--radius-sm);background:none;color:var(--ink-muted);display:inline-flex;align-items:center;justify-content:center}' +
    '.sp-aih .x:hover{background:var(--surface-icon-hover)}' +
    '.sp-aib{flex:1;overflow:auto;padding:16px;display:flex;flex-direction:column;gap:14px}' +
    '.sp-aim{max-width:92%;font-size:var(--text-md);line-height:1.5}' +
    '.sp-aim p{margin:0 0 8px}.sp-aim p:last-child{margin:0}' +
    '.sp-aim.me{align-self:flex-end;background:var(--surface-active);color:var(--ink-strong);padding:8px 12px;border-radius:var(--radius-lg) var(--radius-lg) var(--radius-xs) var(--radius-lg)}' +
    '.sp-aim.bot{align-self:flex-start}' +
    '.sp-aim .src{margin-top:10px;display:grid;gap:6px}' +
    '.sp-aim .src b{font-size:var(--text-xs);font-weight:600;color:var(--ink-muted)}' +
    '.sp-aim .src a{display:grid;gap:1px;padding:8px 10px;border:1px solid var(--line-card);border-radius:var(--radius-md);text-decoration:none;color:var(--brand-text);font-size:var(--text-sm);font-weight:600}' +
    '.sp-aim .src a:hover{background:var(--surface-hover)}' +
    '.sp-aim .src a span{font-size:var(--text-xs);font-weight:500;color:var(--ink-muted)}' +
    '.sp-aim .lim{margin-top:8px;padding:8px 10px;border-radius:var(--radius-md);font-size:var(--text-sm);background:var(--surface-muted);color:var(--ink-body)}' +
    '.sp-aim .lim.warn{background:var(--warn-bg);color:var(--warn-text)}' +
    '.sp-aim .fb{margin-top:8px;display:flex;align-items:center;gap:8px;font-size:var(--text-xs);color:var(--ink-muted)}' +
    '.sp-aim .fb button{border:1px solid var(--line);background:var(--surface);border-radius:var(--radius-pill);height:26px;padding:0 10px;font-size:var(--text-xs);color:var(--ink-body)}' +
    '.sp-ais{display:flex;flex-wrap:wrap;gap:8px}' +
    '.sp-ais button{border:1px solid var(--line);background:var(--surface);border-radius:var(--radius-pill);padding:5px 12px;font-size:var(--text-sm);color:var(--ink-body);text-align:left}' +
    '.sp-ais button:hover{background:var(--surface-muted)}' +
    '.sp-aidots{display:inline-flex;gap:4px;padding:10px 0}.sp-aidots i{width:6px;height:6px;border-radius:var(--radius-round);background:var(--ink-faint)}' +
    '.sp-aif{display:flex;gap:8px;align-items:flex-end;padding:12px 16px calc(12px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--line-divider)}' +
    '.sp-aif textarea{flex:1;min-height:40px;max-height:140px;resize:none;border:1px solid var(--line);border-radius:var(--radius-md);padding:9px 12px;font:inherit;font-size:var(--text-md);color:var(--ink-strong);background:var(--surface)}' +
    '.sp-aif textarea:focus{outline:none;border-color:var(--brand);box-shadow:var(--shadow-focus)}' +
    /* 2026-12-15 Candace: Ask becomes a round arrow button like Gina; a mic button sits beside it with no function yet. */
    '.sp-aif .send{flex:none;width:40px;height:40px;padding:0;border:0;border-radius:var(--radius-round);background:var(--brand);color:var(--surface);display:inline-flex;align-items:center;justify-content:center;box-shadow:0 2px 6px color-mix(in srgb,var(--brand) 28%,transparent)}' +
    '.sp-aif .mic{flex:none;width:40px;height:40px;padding:0;border:0;border-radius:var(--radius-round);background:none;color:var(--ink-body);display:inline-flex;align-items:center;justify-content:center}' +
    '.sp-aif .mic:hover{background:var(--surface-icon-hover)}' +
    /* Mic and send sit inside the input box (Candace 12/15); the box takes the border and the focus ring. */
    '.sp-aibox{flex:1;min-width:0;display:flex;align-items:flex-end;gap:2px;padding:0 4px 0 0;border:1px solid var(--line);border-radius:var(--radius-md);background:var(--surface)}' +
    '.sp-aibox:focus-within{border-color:var(--brand);box-shadow:var(--shadow-focus)}' +
    '.sp-aip .sp-aibox textarea{border:0;border-radius:var(--radius-md);background:none;min-height:38px!important;height:38px!important;max-height:138px!important;padding:9px 4px 9px 12px}' +
    '.sp-aip .sp-aibox textarea:focus{border:0;box-shadow:none}' +
    '.sp-aif .send,.sp-aif .mic{width:32px;height:32px;margin-bottom:3px}' +
    '.sp-aif .send:hover{background:var(--brand-hover)}.sp-aif .send{width:28px;height:28px;margin:0 2px 5px;box-shadow:none}.sp-aif .send svg{width:14px;height:14px}/* 12/15 Candace: arrow button smaller, 28px, no shadow */' +
    '@media (prefers-reduced-motion:no-preference){.sp-aip{animation:spAiIn .14s ease-out}@keyframes spAiIn{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:none}}}';
  var aiBusy = false, aiBack = null;
  // ===== 2026-12-15 AI answers with sources, figures and video =====
  // Candace 12/15 (second round): no Expand. The panel stays at the side and pushes the page over; a source takes the page
  // underneath to that document (Documents reader) or to Service BOM, opens at the cited spot and marks it.
  // Ideal state: Vins can link to a page and mark a sentence or a figure.
  // Steps, torque, stock, page numbers and video times are made up for the proposal. Images reuse part photos.
  // To roll back: restore scratchpad/bak-1208f/nav.js.before-aiab.
  var HUB_Q = 'Customer says the rear hub on a Defy Advanced 3 grinds and the freehub skips. How do we fix it?';
  ['ops', 'quality', 'approver', 'bom', 'logistics'].forEach(function (r) { if (AI_SUGG[r]) AI_SUGG[r] = [HUB_Q].concat(AI_SUGG[r].slice(0, 2)); });
  var aiPending = '';
  var AI_KEY = 'sp-ai-chat';
  // 12/15 Candace: while the assistant waits for the serial, the sample serial is the placeholder and Tab types it in.
  var AI_SERIAL = 'G7GF06144', AI_PH = 'Ask about a part or a document';
  /* 12/15 Candace: the page's own backgrounds (white fade, dots) must run under the panel too, so each page block keeps
     its full width and only its content moves left: padding-right grows by the panel width (480) plus its 28px edge. */
  function aiPush(on) {
    var app = document.querySelector('.app') || document.body;
    [].forEach.call(app.children, function (el) {
      if (/^(HEADER|SCRIPT|STYLE|ASIDE)$/.test(el.tagName)) return;
      if (el.dataset.spPr != null) { el.style.paddingRight = el.dataset.spPr; delete el.dataset.spPr; }
      if (!on || innerWidth <= 1200) return;
      var cs = getComputedStyle(el); if (cs.position === 'fixed' || cs.position === 'absolute') return;
      el.dataset.spPr = el.style.paddingRight; el.style.paddingRight = (parseFloat(cs.paddingRight) + 508) + 'px';
    });
  }
  addEventListener('resize', function () { if (aiEl()) aiPush(true); });
  function aiTopOf(box, el) { return Math.max(0, el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop - 16); }
  function aiHint() { var ta = document.getElementById('spAiIn'); if (ta) ta.placeholder = aiPending === 'hub' ? AI_SERIAL : AI_PH; }
  var AI_P = 'assets/parts/';
  var AI_DOC = {
    sb: { id: 'SB-26-014', pg: 'p.1', url: 'docs.html?read=SB-26-014&at=1' },
    sbw: { id: 'SB-26-014', pg: 'p.1 · Warranty', url: 'docs.html?read=SB-26-014&at=1&c=w' },
    pfh: { id: 'Parts', pg: '152A-11SP12-01', url: 'parts.html?part=152A-11SP12-01#152A-11SP12-01' },
    pbs: { id: 'Parts', pg: '152C-ACCESO-02', url: 'parts.html?part=152C-ACCESO-02#152C-ACCESO-02' },
    gd3: { id: 'GD-0207', pg: 'p.3', url: 'docs.html?read=GD-0207&at=3' },
    gd4: { id: 'GD-0207', pg: 'p.4', url: 'docs.html?read=GD-0207&at=4' },
    gd5: { id: 'GD-0207', pg: 'p.5', url: 'docs.html?read=GD-0207&at=5' },
    vid: { id: 'GD-0207', pg: 'video', url: 'docs.html?read=GD-0207&at=video' },
    bom: { id: 'Service BOM', pg: '', url: 'bom.html?hl=152A-11SP12-01,152C-ACCESO-02#defy' },
    /* 2026-12-15 follow-ups */
    gd2: { id: 'GD-0207', pg: 'p.2 · Torque', url: 'docs.html?read=GD-0207&at=2' },
    bomc: { id: 'Service BOM', pg: 'Defy Advanced 3 2021', url: 'bom.html?rev=C#defy' },
    pm629: { id: 'Parts', pg: '1520-M629R-0001', url: 'parts.html?part=1520-M629R-0001#1520-M629R-0001' },
    /* 2026-12-15 answer formats: rows and sources that open a page */
    pr29: { id: 'Parts', pg: '1520-R29R-0001', url: 'parts.html?part=1520-R29R-0001#1520-R29R-0001' },
    bomd: { id: 'Service BOM', pg: 'Defy Advanced 3 2021 · Rev D', url: 'bom.html?rev=D#defy' },
    tk512: { id: 'TK-26-11-512A', pg: '', url: 'ticket.html?id=TK-26-11-512A&phase=0' },
    gd0207: { id: 'GD-0207', pg: 'Rev 3', url: 'docs.html#GD-0207' },
    gd0150: { id: 'GD-0150', pg: 'Rev 4 · Withdrawn', url: 'docs.html#GD-0150' },
    sbd: { id: 'SB-26-014', pg: 'Rev 1', url: 'docs.html#SB-26-014' },
    fw: { id: 'Firmware', pg: '', url: 'firmware.html' },
    cl: { id: 'Claims list', pg: '', url: 'index.html' },
    err: { id: 'Admin', pg: 'Integration errors', url: 'admin.html#err' }
  };
  var AI_DOCI = '<svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6v18h12V7z"></path><path d="M14 3v4h4"></path></svg>';
  /* 12/15 Candace (answer B): a source is a small number at the end of the sentence, one number per document; the page shows on hover. */
  var AI_NUM = { sbw: 1, sb: 1, gd3: 2, gd4: 2, gd5: 2, vid: 2, bom: 3 };
  function aiCite(k) { var d = AI_DOC[k]; var tip = d.id + (d.pg ? ' · ' + d.pg : ''); return '<button type="button" class="ai-cite" data-ai-doc="' + k + '" data-tip="' + tip + '" aria-label="Source ' + AI_NUM[k] + ': ' + tip + '">' + AI_NUM[k] + '</button>'; }
  var AI_FIG = function (hl) { return '<figure class="ai-fig' + (hl ? ' hl' : '') + '"' + (hl ? '' : ' data-ai-doc="gd4"') + '><div class="img"><span class="pw"><img src="' + AI_P + '152a-11sp12-01.webp" alt="Freehub body coming off the R29-R hub"><span class="pin" style="left:18%;top:42%">1</span><span class="pin" style="left:80%;top:58%">2</span></span></div><figcaption><span><b>Figure 4</b> · Pull the freehub body straight off (1). Keep the pawl springs (2).</span></figcaption></figure>'; };
  var AI_VID = '<div class="ai-vid"><div class="vf"><img src="' + AI_P + '1520-r29r-0001.webp" alt=""><span class="chap">02:14–03:40 · Fit the new freehub body</span><button type="button" class="play" aria-label="Play from 02:14"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"></path></svg></button></div><div class="bar"><span>02:14</span><span class="tl"><i></i></span><span>06:20</span></div><div class="ph">Video · Freehub service R29-R · plays only the part this step needs</div><button type="button" class="vlink" data-ai-doc="vid">All chapters in GD-0207</button></div>';
  /* The claims in the list whose part is an R29-R freehub body or bearing set (19; 10 closed, 3 of them rejected). */
  var AI_SIM_IDS = 'TK-26-10-6DCC,TK-26-10-B8EE,TK-26-10-4AC8,TK-26-10-0D7E,TK-26-10-8FB8,TK-26-10-75D7,TK-26-10-B0F0,TK-26-10-F346,TK-26-10-C2B1,TK-26-09-2508,TK-26-09-90FF,TK-26-09-6D47,TK-26-09-C168,TK-26-09-89CB,TK-26-09-F216,TK-26-09-914E,TK-26-09-04D1,TK-26-09-04A1,TK-26-09-CF39';
  var AI_SHIELD = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"></path><path d="M9 12l2 2 4-4"></path></svg>';
  var AI_GO = '<svg class="go" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"></path></svg>';
  var AI_CHEV = '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"></path></svg>';
  /* Layer 1: the answer card. What to do, whether warranty covers it, and the parts with stock. */
  /* 2026-12-15 warranty wording (BRD AI 08, Expected answer 4): the bulletin covers the model; warranty is decided by Service Ops with the purchase date.
     From a claim, say what its receipt check shows (ticket.html SP_TK_RECEIPT), so it never contradicts the check beside it. */
  function aiCard(claim) {
    var rc = claim && typeof window.SP_TK_RECEIPT === 'function' ? window.SP_TK_RECEIPT() : '';
    var wl = rc === 'missing' ? 'Purchase receipt is missing on ' + claim + '.' : rc === 'waiting' ? 'Purchase receipt requested from the dealer.' : rc === 'received' ? 'Purchase date on the claim: Mar 12, 2024. Service Ops confirms warranty.' : rc ? 'Service Ops confirms warranty.' : 'Warranty still needs the purchase date.';
    return '<div class="ai-card"><div class="ai-top"><span class="ai-kind">Known issue</span><h4>Replace the freehub body and the bearing set.' + aiCite('sb') + '</h4><p>The hub shell can stay unless the ratchet teeth are rounded.</p></div>' +
      '<div class="ai-fact" data-ai-doc="sbw" role="link" tabindex="0" aria-label="Bulletin covers this model. Open the warranty line in SB-26-014"><span class="ic">' + AI_SHIELD + '</span><div><b>Bulletin covers this model' + aiCite('sb') + '</b><span>SB-26-014 · 2021 Defy Advanced 3. ' + wl + '</span></div>' + AI_GO + '</div>' +
      '<div class="ai-fact" data-ai-doc="pfh" role="link" tabindex="0" aria-label="Freehub body R29-R, 11 available in EU Central. Open in Parts"><span class="ic"><img src="' + AI_P + '152a-11sp12-01.webp" alt=""></span><div><b>Freehub body R29-R' + aiCite('bom') + '</b><span>152A-11SP12-01 · ×1</span></div><span class="stk"><i></i>11 available' + AI_GO + '</span></div>' +
      '<div class="ai-fact" data-ai-doc="pbs" role="link" tabindex="0" aria-label="Bearing set R29-R, 24 available in EU Central. Open in Parts"><span class="ic"><img src="' + AI_P + '152c-acceso-02.webp" alt=""></span><div><b>Bearing set R29-R' + aiCite('bom') + '</b><span>152C-ACCESO-02 · ×1</span></div><span class="stk"><i></i>24 available' + AI_GO + '</span></div></div>';
  }
  /* Layer 2: steps, one line each; the figure and the video open on request. */
  function aiSteps() {
    return '<h5 class="ai-h">Steps</h5><ol class="ai-steps">' +
        '<li><span>Remove the rear wheel and the cassette.' + aiCite('gd3') + '</span></li>' +
        '<li><span>Remove both end caps and pull the freehub body straight off. Keep the pawl springs.' + aiCite('gd4') + '</span></li>' +
        '<li><span>Check the ratchet ring. If the teeth are rounded, replace the whole hub.' + aiCite('sb') + '</span></li>' +
        '<li><span>Fit the new parts, grease the pawls lightly, tighten the end caps to 15 N·m.' + aiCite('gd5') + '</span></li>' +
      '</ol><button type="button" class="ai-more" aria-expanded="false" data-ai-media>' + AI_CHEV + '<span>Show figure and video</span></button>' +
      '<div class="ai-media">' + AI_FIG(false) + AI_VID + '</div>' +
      '<div class="ai-read"><b>My reading:</b> the grinding noise suggests dry bearings as well, so replace both in one visit. This is not in the documents.</div>';
  }
  var AI_SRC = '<h5 class="ai-h">Sources</h5><ol class="ai-src">' +
      '<li><i>1</i><div><button type="button" data-ai-doc="sb">SB-26-014 · Rev 1</button><span>Bulletin · Oct 28, 2026</span></div></li>' +
      '<li><i>2</i><div><button type="button" data-ai-doc="gd3">GD-0207 · Rev 3 · pages 3–5</button><span>Guide · Jun 02, 2026</span></div></li>' +
      '<li><i>3</i><div><button type="button" data-ai-doc="bom">Service BOM Defy Advanced 3 2021 · Rev C</button><span>Stock from Parts, EU Central</span></div></li></ol>';
  // opts.claim: opened from a claim, so the bike is known. opts.inline: 'card' or 'rest', the two halves shown in the claim's Suggested fix (no follow-ups, no feedback).
  function aiHubHtml(opts) {
    opts = opts || {};
    if (opts.inline === 'card') return aiCard(opts.claim);
    if (opts.inline) return aiSteps() + '<div class="ai-line"></div>' + AI_SRC;
    return '<div class="ai-ctx">Checked against ' + (opts.claim ? '<b>' + opts.claim + '</b> · ' : '') + '<b>G7GF06144</b> · Defy Advanced 3 2021 · XL · Rear hub R29-R</div>' +
      aiCard(opts.claim) + aiSteps() +
      /* Layer 3: other claims on this part, the reply for the customer, sources, follow-ups. */
      '<div class="ai-sim"><b>19 claims on R29-R hubs</b><a href="index.html?ids=' + AI_SIM_IDS + '&using=' + encodeURIComponent('R29-R hubs') + '">Open</a><span>10 closed · 7 approved, 3 rejected</span></div>' +
      '<div class="ai-acts"><button type="button" class="ai-btn" data-ai-copy><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"></rect><path d="M5 15V5a2 2 0 0 1 2-2h10"></path></svg>Copy reply for customer</button></div>' +
      '<div class="ai-copied"><b>Copied. Paste it into your reply to the customer:</b>Thanks for the details. This is a known issue on 2021 Defy Advanced 3 bikes: the freehub inside the rear hub wears and slips under load. Your Giant dealer can replace the freehub body and the bearings in one visit. Giant service bulletin SB-26-014 describes this repair. Please bring your proof of purchase so the dealer can check whether it is covered by warranty.</div>' +
      '<div class="ai-line"></div>' + AI_SRC +
      '<div class="ai-next"><button type="button" data-ai-q>What if the ratchet teeth are rounded?</button><button type="button" data-ai-q>Show the torque values</button><button type="button" data-ai-q>Write the reply in Hungarian</button></div>' +
      '<div class="fb">Was this right? <button type="button" data-ai-fb>Yes</button><button type="button" data-ai-fb>No</button></div>';
  }
  /* 2026-12-15 answer formats A–E (spec ai-answer-formats.md and the last section of ai-followups-warranty.md, Candace 「要，交給原型」).
     No plain paragraphs: a bold conclusion, rows you can open, numbers as tags or blocks. Sources, numbers and Was this right? stay.
     Rollback: scratchpad/bak-1208f/nav.js.before-aifmt */
  var AI_FB = '<div class="fb">Was this right? <button type="button" data-ai-fb>Yes</button><button type="button" data-ai-fb>No</button></div>';
  var AI_ICO = function (d) { return '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; };
  var AI_I = {
    doc: AI_ICO('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"></path><path d="M14 3v5h5"></path><path d="M9 13h6M9 17h4"></path>'),
    chip: AI_ICO('<rect x="6" y="6" width="12" height="12" rx="2"></rect><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"></path>'),
    claim: AI_ICO('<rect x="4" y="3" width="16" height="18" rx="2"></rect><path d="M8 8h8M8 12h8M8 16h5"></path>'),
    lock: AI_ICO('<rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path>'),
    bike: AI_ICO('<circle cx="6" cy="16" r="4"></circle><circle cx="18" cy="16" r="4"></circle><path d="M6 16l4-8h5l3 8M10 8l3 8"></path>'),
    search: AI_ICO('<circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path>'),
    warn: '<svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l10 18H2z"></path><path d="M12 10v5M12 18h.01"></path></svg>'
  };
  function aiN(key, num) { var d = AI_DOC[key], tip = d.id + (d.pg ? ' · ' + d.pg : ''); return '<button type="button" class="ai-cite" data-ai-doc="' + key + '" data-tip="' + tip + '" aria-label="Source ' + num + ': ' + tip + '">' + num + '</button>'; }
  function aiSrcs(rows) { return '<div class="ai-line"></div><h5 class="ai-h">Sources</h5><ol class="ai-src">' + rows.map(function (r, i) { return '<li><i>' + (i + 1) + '</i><div><button type="button" data-ai-doc="' + r[0] + '">' + r[1] + '</button><span>' + r[2] + '</span></div></li>'; }).join('') + '</ol>'; }
  /* A row: icon or part image, name, a line under it, something on the right, and an arrow when it opens a page */
  function aiRow(o) {
    return '<div class="ai-fact' + (o.cls ? ' ' + o.cls : '') + '"' + (o.doc ? ' data-ai-doc="' + o.doc + '" role="link" tabindex="0"' : '') + ' aria-label="' + (o.aria || o.t.replace(/<[^>]+>/g, '')) + '"><span class="ic' + (o.img ? '' : ' g') + '">' + (o.img ? '<img src="' + AI_P + o.img + '" alt="">' : o.ic || AI_I.doc) + '</span>' +
      '<div><b>' + o.t + '</b><span class="ai-meta">' + (o.sub || '') + '</span>' + (o.sub2 ? '<span class="ai-meta">' + o.sub2 + '</span>' : '') + '</div>' +
      (o.right != null ? '<span class="ai-r">' + o.right + (o.doc ? AI_GO : '') + '</span>' : (o.doc ? AI_GO : '')) + '</div>';
  }
  function aiTop(h, p) { return '<div class="ai-top"><h4>' + h + '</h4>' + (p ? '<p>' + p + '</p>' : '') + '</div>'; }
  var aiTag = function (t, c) { return '<span class="ai-tag ' + (c || 'line') + '">' + t + '</span>'; }; /* the panel opens on pages without pages.css (claims list, claim), so it carries its own copy of the Tag */
  var aiStk = function (n, low) { return '<span class="stk' + (low ? ' low' : '') + '"><i></i>' + n + '</span>'; };
  var AI_OLD = '<span class="ai-old" tabindex="0" data-tip="Stock is from 07:40 because the inventory system is not responding. Do not promise a date." aria-label="Stock is from 07:40 because the inventory system is not responding. Do not promise a date.">' + AI_I.warn + '07:40</span>';
  /* the two hubs: R29-R is obsolete, M629-R is its alternative in Rev D (same rows in the follow-up and in the "what can replace" answer) */
  function aiHubRows(c) {
    return aiRow({ doc: 'pr29', img: '1520-r29r-0001.webp', t: 'R.Hub R29-R', sub: '1520-R29R-0001 ' + aiTag('Obsolete', 'bad'), right: aiStk('3 available'), aria: 'R.Hub R29-R, obsolete, 3 available. Open in Parts' }) +
      aiRow({ doc: 'pm629', img: '1520-m629r-0001.webp', t: 'R.Hub M629-R', sub: '1520-M629R-0001 ' + aiTag('Alternative · Rev D in review', 'info'), sub2: '+ freehub body 1529-165DQ2-03 · disc 142x12 only', right: aiStk('0 · 40 on Dec 04', true) + AI_OLD, aria: 'R.Hub M629-R, alternative in Revision D in review, 0 available, 40 on Dec 04. Open in Parts' }) +
      '<div class="ai-foot">Until Rev D is released, the BOM owner decides.' + aiN('bomd', c) + '</div>';
  }
  /* E: one icon, one sentence, a hint, then actions or chips */
  function aiE(ic, h, hint, acts) { return '<div class="ai-e"><span class="ic g">' + ic + '</span><div><b>' + h + '</b>' + (hint ? '<span>' + hint + '</span>' : '') + (acts ? '<div class="ai-next">' + acts + '</div>' : '') + '</div></div>'; }
  function aiFollow(k) {
    if (k === 'teeth') return '<div class="ai-card">' + aiTop('Replace the whole rear hub.' + aiN('sb', 1), 'The freehub body alone will not fix rounded teeth.') + aiHubRows(2) + '</div>' +
      aiSrcs([['sb', 'SB-26-014 · Rev 1', 'Bulletin · Oct 28, 2026'], ['bomd', 'Service BOM Defy Advanced 3 2021 · Rev D', 'In review']]) + AI_FB;
    if (k === 'torque') return '<div class="ai-card"><div class="ai-kv"><span>End caps</span><b>15 N·m' + aiN('gd5', 1) + '</b></div><div class="ai-kv"><span>Cassette lockring</span><b>40 N·m' + aiN('gd2', 1) + '</b></div>' +
      '<div class="ai-foot">TQ-2026 is in review, not used.</div></div>' +
      aiSrcs([['gd2', 'GD-0207 · Rev 3 · pages 2 and 5', 'Guide · Jun 02, 2026']]) + AI_FB;
    return '<p>Here is the reply in Hungarian. Check it before sending.</p>' +
      '<div class="ai-copied on"><b>Reply in Hungarian:</b>Köszönjük a részleteket. Ez ismert hiba a 2021-es Defy Advanced 3 kerékpároknál: a hátsó agy szabadonfutója elkopik, és terhelés alatt megcsúszik. A Giant márkakereskedő egy alkalommal kicseréli a szabadonfutó-testet és a csapágyakat. A Giant SB-26-014 számú szervizközleménye leírja ezt a javítást. Kérjük, hozza magával a vásárlást igazoló bizonylatot, hogy a kereskedő ellenőrizni tudja, érvényes-e rá a garancia.</div>' +
      '<div class="ai-acts"><button type="button" class="ai-btn" data-ai-copy><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"></rect><path d="M5 15V5a2 2 0 0 1 2-2h10"></path></svg>Copy reply</button></div>' + AI_FB;
  }
  var AI_CSS2 =
    '.sp-aip{width:min(480px,100vw);flex-direction:row}' +
    '.sp-aib{-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 14px);mask-image:linear-gradient(to bottom,transparent 0,#000 14px)}' + /* text scrolled under the heading fades instead of being cut */
    /* Below the header; from 1201px the page moves over instead of being covered, so a marked spot is not hidden. */
    '/* 12/15 Candace: same as the Service Management Conversation panel. 1201+: a card below the header, rounded, 16px off the bottom; 771-1200: full-height drawer with a scrim */@media (min-width:1201px){.sp-aip{top:calc(var(--sp-ai-top,64px) + 16px);right:28px;bottom:16px;border:1px solid var(--line-card);border-radius:var(--radius-lg);box-shadow:var(--shadow-card);overflow:hidden}}.sp-aiscrim{display:none}@media (min-width:771px) and (max-width:1200px){.sp-aiscrim{display:block;position:fixed;z-index:1149;inset:0;background:color-mix(in srgb,var(--ink) 40%,transparent)}}' +
    'body.sp-ai-push .sp-tw{overflow-x:auto!important}body.sp-ai-push .sp-tw thead,body.sp-ai-push .sp-tw thead th{position:static!important;top:auto!important}/* 12/15 Candace: while the table scrolls sideways, its first column (Document, Release, Service part…) stays put */body.sp-ai-push .sp-tw .sp-t td[colspan]{position:static!important;box-shadow:none!important}body.sp-ai-push .sp-tw .sp-t td[colspan]>.grp-l{position:sticky;left:20px}body.sp-ai-push .sp-tw .sp-t th:first-child,body.sp-ai-push .sp-tw .sp-t td:first-child:not([colspan]){position:sticky!important;left:0;z-index:2;box-shadow:1px 0 0 var(--line-divider)}:where(body.sp-ai-push .sp-tw .sp-t) td:first-child{background:var(--surface)}:where(body.sp-ai-push .sp-tw .sp-t) th:first-child{background:var(--surface-muted)}/* 12/15: a table narrowed by the panel scrolls inside its card */.mi-note,.mi-pop{z-index:1160!important}.mi-tip{z-index:1159!important}/* 12/15 Candace: notifications stay above the assistant */' +
    '.sp-aip.still{animation:none!important}' +
    '.ai-vid .vlink{display:block;margin:0 10px 10px;padding:0;border:0;background:none;font:inherit;font-size:var(--text-xs);font-weight:600;color:var(--surface);text-decoration:underline;cursor:pointer}' +
    '.ai-fig[data-ai-doc]{cursor:pointer}' +
    '.sp-aic{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;background:var(--surface)}' +
    /* Answer pieces, shared with the claim page's Suggested fix. */
    /* 12/15 Candace: answer B. Card first, steps one line each, figure and video on request, numbered sources. */
    '.ai-ctx{margin-bottom:12px;font-size:var(--text-xs);color:var(--ink-muted)}.ai-ctx b{font-weight:600;color:var(--ink-body)}' +
    '.ai-card{margin-bottom:12px;border:1px solid var(--line-card);border-radius:var(--radius-md);overflow:hidden;background:var(--surface)}' +
    '.ai-top{padding:12px 14px;background:var(--surface-soft)}' +
    '.ai-kind{display:inline-flex;align-items:center;height:22px;padding:0 8px;border-radius:var(--radius-xs);background:var(--surface-active);color:var(--brand-text);font-size:var(--text-xs);font-weight:600}' +
    '.ai-top h4{margin:8px 0 2px;font-size:var(--text-lg);line-height:1.35;font-weight:600;color:var(--ink-strong)}' +
    '.ai-top p{margin:0;font-size:var(--text-sm);color:var(--ink-muted)}' +
    '.ai-fact{display:grid;grid-template-columns:36px minmax(0,1fr) auto;gap:10px;align-items:center;padding:8px 14px;border-top:1px solid var(--line-row);font-size:var(--text-sm)}' +
    /* 12/15 Candace: the warranty row opens the bulletin line, a part row opens the part in Parts */
    '.ai-fact[data-ai-doc]{cursor:pointer}.ai-fact[data-ai-doc]:hover{background:var(--surface-hover)}.ai-fact .go{flex:none;color:var(--ink-icon-muted);margin-left:2px}.ai-fact[data-ai-doc]:hover .go{color:var(--ink-body)}.ai-fact>svg.go{justify-self:end}' +
    '.ai-fact .ic{width:36px;height:36px;border-radius:var(--radius-sm);background:var(--surface-muted);display:flex;align-items:center;justify-content:center;overflow:hidden;color:var(--ok)}' +
    '.ai-fact .ic img{width:30px;height:30px;object-fit:contain;mix-blend-mode:multiply}' +
    '.ai-fact b{display:block;font-weight:600;color:var(--ink-strong);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.ai-fact div>span{font-size:var(--text-xs);color:var(--ink-muted)}' +
    '.ai-fact .stk{display:inline-flex;align-items:center;gap:6px;font-size:var(--text-xs);font-weight:600;white-space:nowrap}' +
    '.ai-fact .stk i{width:7px;height:7px;border-radius:var(--radius-round);background:var(--ok)}.ai-fact .stk.low{color:var(--warn-text)}.ai-fact .stk.low i{background:var(--warn)}' +
    '.ai-h{margin:0 0 6px;font-size:var(--text-xs);font-weight:600;color:var(--ink-muted)}' +
    '.ai-steps{list-style:none;display:grid;gap:6px;margin:0 0 8px;padding:0;counter-reset:s}' +
    '.ai-steps>li{display:grid;grid-template-columns:22px minmax(0,1fr);gap:0 10px;counter-increment:s}' +
    '.ai-steps>li::before{content:counter(s);width:22px;height:22px;border-radius:var(--radius-round);background:var(--surface-muted);color:var(--ink-body);font-size:var(--text-xs);font-weight:700;display:flex;align-items:center;justify-content:center;margin-top:1px}' +
    '.ai-cite{display:inline-flex;align-items:center;justify-content:center;min-width:16px;height:16px;margin-left:3px;padding:0 4px;border:0;border-radius:var(--radius-round);background:var(--surface-active);font:inherit;font-size:11px;font-weight:700;line-height:1;color:var(--brand-text);vertical-align:3px;cursor:pointer}' +
    '.ai-cite:hover,.ai-cite.on{background:var(--brand);color:var(--surface)}' +
    '.ai-more{display:inline-flex;align-items:center;gap:6px;margin:0 0 12px;padding:0;border:0;background:none;font:inherit;font-size:var(--text-sm);font-weight:600;color:var(--ink-body);cursor:pointer}' +
    '.ai-more:hover span{text-decoration:underline}.ai-more svg{transition:transform .14s}.ai-more[aria-expanded="true"] svg{transform:rotate(90deg)}' +
    '.ai-media{display:none;gap:8px;margin:-4px 0 12px}.ai-media.on{display:grid}.ai-media .ai-fig,.ai-media .ai-vid{margin:0}' +
    '.ai-sim{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;align-items:center;margin-bottom:12px;padding:10px 14px;border:1px solid var(--line-card);border-radius:var(--radius-md);font-size:var(--text-sm)}' +
    '.ai-sim b{font-weight:600;color:var(--ink-strong)}.ai-sim span{font-size:var(--text-xs);color:var(--ink-muted)}' +
    '.ai-sim a{grid-row:span 2;font-weight:600;color:var(--brand-text);text-decoration:underline}' +
    '.ai-line{height:1px;margin:4px 0 12px;background:var(--line-row)}' +
    '.ai-src{display:grid;gap:4px;margin:0 0 12px;padding:0;list-style:none}' +
    '.ai-src li{display:grid;grid-template-columns:22px minmax(0,1fr);gap:8px;align-items:baseline}' +
    '.ai-src li>i{font-style:normal;font-size:11px;font-weight:700;line-height:16px;text-align:center;color:var(--brand-text);background:var(--surface-active);border-radius:var(--radius-round)}' +
    '.ai-src button{padding:0;border:0;background:none;text-align:left;font:inherit;font-size:var(--text-sm);font-weight:600;color:var(--brand-text);cursor:pointer}.ai-src button:hover{text-decoration:underline}' +
    '.ai-src span{margin-left:6px;font-size:var(--text-xs);color:var(--ink-muted)}' +
    '.ai-next{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}' +
    '.ai-next button{height:30px;padding:0 12px;border:1px solid var(--line);border-radius:var(--radius-pill);background:var(--surface);font:inherit;font-size:var(--text-sm);color:var(--ink-body);cursor:pointer}.ai-next button:hover{background:var(--surface-hover)}' +
    '.ai-fig{margin:8px 0 0;border:1px solid var(--line-card);border-radius:var(--radius-md);overflow:hidden;background:var(--surface)}' +
    '.ai-fig .img{background:var(--surface-muted);display:flex;align-items:center;justify-content:center;height:180px}' +
    '.ai-fig .pw{position:relative;display:inline-block;max-width:80%}' +
    '.ai-fig .pw img{display:block;max-height:160px;max-width:100%;object-fit:contain;mix-blend-mode:multiply}' +
    '.ai-fig .pin{position:absolute;transform:translate(-50%,-50%);width:22px;height:22px;border-radius:var(--radius-round);background:var(--brand);color:var(--surface);font-size:var(--text-xs);font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 3px var(--surface)}' +
    '.ai-fig figcaption{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;font-size:var(--text-xs);color:var(--ink-muted);border-top:1px solid var(--line-row)}' +
    '.ai-fig figcaption b{color:var(--ink-body);font-weight:600}' +
    '.ai-vid{margin-top:8px;border-radius:var(--radius-md);overflow:hidden;background:var(--ink);color:var(--surface)}' +
    '.ai-vid .vf{position:relative;height:160px;padding-top:32px;box-sizing:border-box;display:flex;align-items:center;justify-content:center}/* 12/15 Candace: play sits in the middle of the space under the chapter label */' +
    '.ai-vid .vf img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:.35}' +
    '.ai-vid .play{position:relative;width:48px;height:48px;border:0;border-radius:var(--radius-round);background:var(--surface);color:var(--ink);display:flex;align-items:center;justify-content:center;cursor:pointer}' +
    '.ai-vid .chap{position:absolute;left:10px;top:10px;font-size:var(--text-xs);font-weight:600;padding:2px 8px;border-radius:var(--radius-xs);background:rgba(0,0,0,.55)}' +
    '.ai-vid .bar{display:flex;align-items:center;gap:10px;padding:8px 10px;font-size:var(--text-xs)}' +
    '.ai-vid .tl{position:relative;flex:1;height:4px;border-radius:2px;background:rgba(255,255,255,.25)}' +
    '.ai-vid .tl i{position:absolute;top:-2px;height:8px;border-radius:4px;background:var(--brand-line);left:35%;width:23%}' +
    '.ai-vid .ph{padding:0 10px 8px;font-size:var(--text-xs);color:rgba(255,255,255,.7)}' +
    '.ai-read{margin:0 0 12px;padding:8px 10px;border-radius:var(--radius-md);background:var(--surface-muted);font-size:var(--text-sm);color:var(--ink-body)}' +
    '.ai-read b{font-weight:600}' +
    /* 2026-12-15 answer formats A–E */
    '.ai-top h4:first-child{margin-top:0}' +
    '.ai-fact .ic.g{color:var(--ink-body)}' +
    '.ai-fact .ai-meta{display:flex;flex-wrap:wrap;align-items:center;gap:2px 6px;font-size:var(--text-xs);color:var(--ink-muted)}' +
    '.ai-tag{display:inline-flex;align-items:center;font-size:var(--text-xs);font-weight:600;line-height:18px;padding:0 8px;border-radius:var(--radius-pill);white-space:nowrap}.ai-tag.ok{background:var(--ok-bg);color:var(--ok-text)}.ai-tag.info{background:var(--surface-active);color:var(--brand-text)}.ai-tag.warn{background:var(--warn-bg);color:var(--warn-text)}.ai-tag.bad{background:var(--danger-bg);color:var(--danger)}.ai-tag.line{background:var(--surface);box-shadow:inset 0 0 0 1px var(--line);color:var(--ink-muted)}' +
    '.ai-fact .ai-meta .ai-cite{vertical-align:0}' +
    '.ai-fact .ai-r{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}' +
    '.ai-fact .ai-r .stk{display:inline-flex}' +
    '.ai-fact.gone b{color:var(--ink-muted);text-decoration:line-through}' +
    '.ai-old{display:inline-flex;align-items:center;gap:3px;font-size:11px;font-weight:600;color:var(--warn-text);cursor:default}' +
    '.ai-foot{padding:8px 14px;border-top:1px solid var(--line-row);font-size:var(--text-sm);color:var(--ink-muted)}' +
    '.ai-kv{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:10px 14px;font-size:var(--text-sm)}.ai-kv + .ai-kv{border-top:1px solid var(--line-row)}.ai-kv span{color:var(--ink-body)}.ai-kv b{font-weight:600;color:var(--ink-strong);font-variant-numeric:tabular-nums}' +
    '.ai-e{display:grid;grid-template-columns:36px minmax(0,1fr);gap:10px;align-items:start;margin-bottom:12px;padding:12px 14px;border:1px solid var(--line-card);border-radius:var(--radius-md);font-size:var(--text-sm)}' +
    '.ai-e .ic{width:36px;height:36px;border-radius:var(--radius-sm);background:var(--surface-muted);display:flex;align-items:center;justify-content:center;color:var(--ink-body)}' +
    '.ai-e b{display:block;font-weight:600;color:var(--ink-strong);line-height:1.4}.ai-e > div > span{display:block;margin-top:2px;font-size:var(--text-xs);color:var(--ink-muted)}.ai-e .ai-next{margin:10px 0 0}' +
    '.ai-next .ai-btn,.ai-tkn .ai-btn{height:30px;font-size:var(--text-sm);text-decoration:none}' +
    '.ai-tk{display:grid;gap:2px;padding:12px 14px;background:var(--surface-soft);font-size:var(--text-xs);color:var(--ink-muted)}' +
    '.ai-tkh{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;margin-bottom:2px}.ai-tkh b{font-size:var(--text-md);font-weight:600;color:var(--ink-strong)}' +
    '.ai-late{font-style:normal;font-weight:600;color:var(--danger)}' +
    '.ai-tkn{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;padding:10px 14px;border-top:1px solid var(--line-row)}' +
    '.ai-card .ai-read{margin:0 14px 10px}' +
    '.ai-tblw{padding:8px 14px 4px;border-top:1px solid var(--line-row)}' +
    '.ai-stale{display:flex;align-items:center;gap:4px;margin-bottom:4px;font-size:var(--text-xs);font-weight:600;color:var(--warn-text)}' +
    '.ai-tbl{width:100%;border-collapse:collapse;font-size:var(--text-sm)}.ai-tbl th{padding:6px 0;text-align:left;font-size:var(--text-xs);font-weight:600;color:var(--ink-muted);border-bottom:1px solid var(--line-row)}.ai-tbl td{padding:6px 0;color:var(--ink-body);border-bottom:1px solid var(--line-row)}.ai-tbl tr:last-child td{border-bottom:0}.ai-tbl .n{text-align:right;padding-right:24px;font-variant-numeric:tabular-nums}' +
    '.ai-days{display:inline-flex;align-items:center;height:20px;padding:0 8px;border-radius:var(--radius-pill);background:var(--surface-muted);font-size:11px;font-weight:600;color:var(--ink-body)}.ai-days.late{background:var(--danger-bg);color:var(--danger)}' +
    '.ai-all{display:block;padding:8px 14px;border-top:1px solid var(--line-row);font-size:var(--text-sm);font-weight:600;color:var(--brand-text);text-decoration:none}.ai-all:hover{text-decoration:underline}' +
    '.ai-nums{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:12px}' +
    '.ai-num{display:grid;gap:2px;padding:12px 14px;border:1px solid var(--line-card);border-radius:var(--radius-md);text-decoration:none;color:inherit}.ai-num:hover{background:var(--surface-hover)}.ai-num b{font-size:var(--text-xl);font-weight:600;color:var(--ink-strong);font-variant-numeric:tabular-nums}.ai-num span{font-size:var(--text-xs);color:var(--ink-muted)}' +
    '.ai-acts{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}' +
    '.ai-btn{display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 12px;border:1px solid var(--line);border-radius:var(--radius-sm);background:var(--surface);font:inherit;font-size:var(--text-md);font-weight:500;color:var(--ink-strong);white-space:nowrap;cursor:pointer}' +
    '.ai-btn:hover{background:var(--surface-hover)}' +
    '.ai-copied{display:none;margin:-4px 0 12px;padding:10px 12px;border:1px solid var(--line-card);border-radius:var(--radius-md);font-size:var(--text-sm);line-height:1.5;color:var(--ink-body)}' +
    '.ai-copied.on{display:block}.ai-copied b{display:block;margin-bottom:4px;font-size:var(--text-xs);color:var(--ink-muted);font-weight:600}' +
    '.sp-aim.rich{container-type:inline-size;max-width:100%;align-self:stretch}';
  function aiCss() { if (!document.getElementById('sp-ai-css')) { var st = document.createElement('style'); st.id = 'sp-ai-css'; st.textContent = AI_CSS + AI_CSS2; document.head.appendChild(st); } }
  // Conversation state survives page changes in this tab (sessionStorage), so a source can take you to its page
  // while the panel stays open beside it with the same answer.
  // 12/15 Candace: reloading the page starts a new conversation; moving between pages keeps it.
  (function () { try { var nv = performance.getEntriesByType('navigation')[0]; if (nv && nv.type === 'reload') sessionStorage.removeItem(AI_KEY); } catch (e) {} })();
  (function () { try { var h = JSON.parse(localStorage.getItem(AI_KEY + '-handoff') || 'null'); localStorage.removeItem(AI_KEY + '-handoff'); if (h && Date.now() - h.t < 15000 && !sessionStorage.getItem(AI_KEY)) sessionStorage.setItem(AI_KEY, JSON.stringify(h)); } catch (e) {} })();
  function aiState() { try { return JSON.parse(sessionStorage.getItem(AI_KEY) || 'null') || {}; } catch (e) { return {}; } }
  function aiSave(extra) {
    var p = aiEl(), s = aiState();
    if (p) { s.html = p.querySelector('.sp-aib').innerHTML; s.open = true; }
    s.pending = aiPending;
    for (var k in (extra || {})) s[k] = extra[k];
    try { sessionStorage.setItem(AI_KEY, JSON.stringify(s)); } catch (e) {}
  }
  // A source opens its page and marks the cited spot. From a claim the page opens in a new tab, so review work is not lost.
  function aiGo(k) {
    var d = AI_DOC[k]; if (!d) return;
    var onClaim = /ticket\.html$/.test(location.pathname);
    aiSave({ on: k, open: innerWidth > 1200 }); /* below 1201 the panel covers the page, so the cited page opens with it closed */
    if (onClaim) {
      // The new tab does not share this tab's sessionStorage, so hand the conversation over through localStorage once.
      try { var h = aiState(); h.open = true; h.t = Date.now(); localStorage.setItem(AI_KEY + '-handoff', JSON.stringify(h)); } catch (x) {}
      /* 2026-12-16 the document knows which claim it came from, so it can say whether the claim's bike is covered */
      var cid = new URLSearchParams(location.search).get('id') || 'TK-26-11-7C2A', u = /^docs\.html\?read=/.test(d.url) ? d.url.replace(/(#|$)/, '&claim=' + encodeURIComponent(cid) + '$1') : d.url;
      window.open(u, '_blank'); aiSave({ open: !!aiEl() });
    }
    else location.href = d.url;
  }
  // From a claim: the bike is already known, so the answer comes without asking for the serial.
  function aiSeedClaim(claim) {
    return '<div class="sp-aim me">' + HUB_Q.replace('the rear hub on a', 'the rear hub on this') + '</div><div class="sp-aim bot rich">' + aiHubHtml({ claim: claim }) + '</div>';
  }
  function aiFromClaim(claim) {
    aiOpen();
    var b = aiEl().querySelector('.sp-aib');
    if (!b.querySelector('.ai-steps')) { b.innerHTML = aiSeedClaim(claim); aiSave(); }
    aiEl().querySelector('textarea').focus({ focusVisible: false });
  }
  window.SP_NAV.aiHubHtml = aiHubHtml; window.SP_NAV.aiCss = aiCss; window.SP_NAV.aiFromClaim = aiFromClaim;
  document.addEventListener('click', function (e) {
    var t = e.target;
    var cp = t.closest('[data-ai-copy]'); if (cp) { var r = cp.closest('.sp-aim, .ai-wrap').querySelector('.ai-copied'); if (r) { if (r.classList.contains('on') && r.firstChild) r.firstChild.textContent = 'Copied. Paste it into your reply to the customer:'; r.classList.add('on'); aiSave(); } return; }
    var md = t.closest('[data-ai-media]'); if (md) { var mo = md.getAttribute('aria-expanded') !== 'true'; md.setAttribute('aria-expanded', String(mo)); md.querySelector('span').textContent = mo ? 'Hide figure and video' : 'Show figure and video'; md.nextElementSibling.classList.toggle('on', mo); if (aiEl() && aiEl().contains(md)) aiSave(); return; }
    var pl = t.closest('.ai-vid .play'); if (pl) { pl.closest('.ai-vid').querySelector('.ph').textContent = 'Placeholder: there is no real video in the prototype.'; return; }
    var c = t.closest('[data-ai-doc]'); if (!c) return;
    e.preventDefault();
    var p = aiEl();
    if (!(p && p.contains(c))) {
      // A source in the claim's Suggested fix: the new tab gets the same answer in its panel.
      var s = aiState(); if (!s.html || s.html.indexOf('ai-steps') < 0) { s.html = aiSeedClaim((c.closest('[data-ai-claim]') || { getAttribute: function () { return ''; } }).getAttribute('data-ai-claim')); try { sessionStorage.setItem(AI_KEY, JSON.stringify(s)); } catch (x) {} }
    }
    aiGo(c.getAttribute('data-ai-doc'));
  });
  // Arriving from a source: mark the cited rows on Service BOM (?hl=part,part). The document reader marks its own page.
  (function () {
    var hl = new URLSearchParams(location.search).get('hl'); if (!hl) return;
    var codes = hl.split(',');
    function mark() {
      var first = null;
      document.querySelectorAll('tr').forEach(function (tr) {
        var txt = tr.textContent; if (tr.offsetParent && codes.some(function (c) { return txt.indexOf(c) > -1; }) && !tr.querySelector('tr')) { tr.classList.add('sp-cited'); first = first || tr; }
      });
      if (first && !mark.done) {
        mark.done = 1;
        // Same label as the document reader, on the group row above the cited parts (e.g. Rear wheel).
        var g = first; while (g && !(g.classList.contains('grp') || g.querySelector('td[colspan]'))) g = g.previousElementSibling;
        var n = document.querySelectorAll('tr.sp-cited').length;
        if (g && !g.querySelector('.sp-cited-tag')) g.firstElementChild.insertAdjacentHTML('beforeend', '<span class="sp-cited-tag"><img src="assets/ai-thought.webp" alt="">Cited by the assistant · ' + n + ' parts</span>');
        (g || first).scrollIntoView({ block: 'center' });
      }
    }
    var css = document.createElement('style'); css.textContent = 'tr.sp-cited>td{background:var(--surface-selected)!important;box-shadow:inset 0 1px 0 var(--brand-line-soft),inset 0 -1px 0 var(--brand-line-soft)}tr.sp-cited>td:first-child{box-shadow:inset 1px 0 0 var(--brand-line-soft),inset 0 1px 0 var(--brand-line-soft),inset 0 -1px 0 var(--brand-line-soft)}tr.sp-cited>td:last-child{box-shadow:inset -1px 0 0 var(--brand-line-soft),inset 0 1px 0 var(--brand-line-soft),inset 0 -1px 0 var(--brand-line-soft)}tr.sp-cited+tr.sp-cited>td{box-shadow:inset 0 -1px 0 var(--brand-line-soft)}tr.sp-cited+tr.sp-cited>td:first-child{box-shadow:inset 1px 0 0 var(--brand-line-soft),inset 0 -1px 0 var(--brand-line-soft)}tr.sp-cited+tr.sp-cited>td:last-child{box-shadow:inset -1px 0 0 var(--brand-line-soft),inset 0 -1px 0 var(--brand-line-soft)}' + /* 12/15 Candace: light blue, not yellow */
      '.sp-cited-tag{display:inline-flex;align-items:center;gap:6px;margin-left:12px;padding:0 8px;height:22px;border:1px solid var(--brand-line-soft);box-sizing:border-box;border-radius:var(--radius-pill);background:var(--surface-selected);color:var(--brand-text);font-size:var(--text-xs);font-weight:600;vertical-align:1px}.sp-cited-tag img{width:16px;height:16px}';
    document.head.appendChild(css);
    [900, 1800, 3000].forEach(function (ms) { setTimeout(mark, ms); });
  })();
  // ===== end 2026-12-15 AI answers =====

  function aiEl() { return document.querySelector('.sp-aip'); }
  function aiClose() { var p = aiEl(); if (!p) return; aiSave({ open: false }); p.remove(); document.querySelectorAll('.sp-aiscrim').forEach(function (x) { x.remove(); }); document.body.classList.remove('sp-ai-push'); aiPush(false); if (aiBack && aiBack.focus) aiBack.focus({ focusVisible: false }); }
  function aiOpen(q, still) {
    var p = aiEl();
    if (!p) {
      aiBack = document.activeElement;
      aiCss();
      p = document.createElement('aside'); p.className = 'sp-aip'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Assistant'); p.tabIndex = -1;
      p.innerHTML = '<div class="sp-aic"><div class="sp-aih">' + ICON.ai + '<h2>Assistant</h2><button type="button" class="x" aria-label="Close assistant"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button></div>' +
        '<div class="sp-aib" aria-live="polite"><div class="sp-aim bot"><p>Ask about parts, documents or claims you can access. I show my sources and can’t change anything.</p></div><div class="sp-ais">' + (AI_SUGG[getRole()] || AI_SUGG.ops).map(function (s) { return '<button type="button" data-ai-q>' + s + '</button>'; }).join('') + '</div></div>' +
        '<div class="sp-aif"><div class="sp-aibox"><textarea rows="1" id="spAiIn" aria-label="Ask the assistant" placeholder="Ask about a part or a document"></textarea><button type="button" class="mic" aria-label="Voice input"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"></rect><path d="M5.5 11a6.5 6.5 0 0 0 13 0"></path><path d="M12 17.5V21"></path></svg></button><button type="button" class="send" aria-label="Ask"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"></path><path d="m5.5 11.5 6.5-6.5 6.5 6.5"></path></svg></button></div></div></div>' +
        '';
      var st = aiState();
      if (st.html) { p.querySelector('.sp-aib').innerHTML = st.html; aiPending = st.pending || ''; if (st.on) p.querySelectorAll('.ai-cite[data-ai-doc="' + st.on + '"]').forEach(function (c) { c.classList.add('on'); }); }
      if (still) p.classList.add('still');
      document.documentElement.style.setProperty('--sp-ai-top', (function () { var h = document.querySelector('header.top'); return h ? Math.max(0, Math.round(h.getBoundingClientRect().bottom)) : 0; })() + 'px');
      document.body.classList.add('sp-ai-push'); aiPush(true);
      var sc = document.createElement('div'); sc.className = 'sp-aiscrim'; sc.addEventListener('click', function () { aiClose(); }); document.body.appendChild(sc);
      document.body.appendChild(p);
      // Back on a page: start at the step whose source was opened, or at the last question; never mid-line.
      if (st.html) { var b0 = p.querySelector('.sp-aib'), on = st.on && p.querySelector('.ai-cite.on'), mes = p.querySelectorAll('.sp-aim.me'); var tgt = on ? (on.closest('li, .ai-top, .ai-fact, figure') || on) : mes[mes.length - 1]; if (tgt) b0.scrollTop = aiTopOf(b0, tgt); }
      aiHint();
      if (!still) p.querySelector('textarea').focus({ focusVisible: false });
      aiSave();
    }
    if (q) aiAsk(q);
  }
  function aiAsk(q) {
    var p = aiEl(), b = p.querySelector('.sp-aib'), ta = p.querySelector('textarea');
    if (aiBusy) { window.SP_NAV.toast('Wait for the current answer first.'); return; }
    q = String(q).trim(); if (!q) return;
    var sg = b.querySelector('.sp-ais'); if (sg) sg.remove();
    var me = document.createElement('div'); me.className = 'sp-aim me'; me.textContent = q; b.appendChild(me);
    ta.value = ''; ta.style.height = '';
    var wait = document.createElement('div'); wait.className = 'sp-aim bot'; wait.innerHTML = '<span class="sp-aidots" aria-label="Looking it up"><i></i><i></i><i></i></span>'; b.appendChild(wait);
    me.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    aiBusy = true;
    setTimeout(function () {
      var a = aiAnswer(q), e = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
      if (a.rich) { wait.className = 'sp-aim bot rich'; wait.innerHTML = aiHubHtml(); } else if (a.html) { wait.className = 'sp-aim bot rich'; wait.innerHTML = a.html; } else
      wait.innerHTML = a.p.map(function (x) { return '<p>' + e(x) + '</p>'; }).join('') +
        (a.stale ? '<div class="lim warn">Some of this data is old. Check the time on each source.</div>' : '') +
        (a.none ? '<div class="lim">No answer without a source.</div>' : '') +
        (a.refuse ? '<div class="lim">Your access decides what I can search.</div>' : '') +
        (a.s.length ? '<div class="src"><b>Sources</b>' + a.s.map(function (s) { return '<a href="' + s.h + '">' + e(s.l) + (s.m ? '<span>' + e(s.m) + '</span>' : '') + '</a>'; }).join('') + '</div>' : '') +
        (a.s.length ? '<div class="fb">Was this right? <button type="button" data-ai-fb>Yes</button><button type="button" data-ai-fb>No</button></div>' : '');
      aiBusy = false; aiSave(); aiHint();
      /* 12/15: long answers start with the question at the top edge, so no line is cut in half */
      var room = b.clientHeight;
      if (wait.offsetHeight > room) b.scrollTo({ top: aiTopOf(b, me), behavior: 'smooth' }); else wait.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }, 700);
  }
  window.SP_NAV.askAI = function (q) { aiOpen(q); };
  window.SP_NAV.aiRepush = function () { if (aiEl()) aiPush(true); }; /* 12/15: a page that builds its content later (the document reader) moves it beside the open panel */
  // ?ask=… opens the assistant with that question, so flow diagrams can link straight to an answer (2026-11-26).
  (function () { var q = new URLSearchParams(location.search).get('ask'); if (q) setTimeout(function () { aiOpen(q); }, 300); })();
  // The panel was open on the previous page: open it again, without the slide-in, with the same conversation.
  (function () { if (aiState().open && innerWidth > 1200 && !new URLSearchParams(location.search).get('ask')) { var go = function () { aiOpen(null, true); }; if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go(); } })();
  document.addEventListener('click', function (e) {
    var t = e.target, p = aiEl(); if (!p || !p.contains(t)) return;
    if (t.closest('.x')) aiClose();
    else if (t.closest('.send')) aiAsk(p.querySelector('textarea').value);
    else if (t.closest('[data-ai-q]')) aiAsk(t.closest('[data-ai-q]').textContent);
    else if (t.closest('[data-ai-focus]')) { var ta2 = p.querySelector('textarea'); if (ta2) ta2.focus(); }
    else if (t.closest('[data-ai-fb]')) { var fb = t.closest('.fb'); fb.textContent = 'Thanks. Your feedback goes to the assistant team.'; aiSave(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('ai-fact') && e.target.hasAttribute('data-ai-doc')) { e.target.click(); return; }
    var p = aiEl(); if (!p) return;
    if (e.key === 'Escape' && !document.querySelector('.sp-pop')) aiClose();
    if (e.target.id === 'spAiIn' && e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); aiAsk(e.target.value); }
    if (e.target.id === 'spAiIn' && e.key === 'Tab' && !e.shiftKey && !e.target.value && e.target.placeholder === AI_SERIAL) { e.preventDefault(); e.target.value = AI_SERIAL; }
  });
  document.addEventListener('input', function (e) { if (e.target.id === 'spAiIn') { e.target.style.setProperty('height', '38px', 'important'); e.target.style.setProperty('height', Math.min(138, e.target.scrollHeight) + 'px', 'important'); } });
  // ===== end AI assistant panel =====

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
})();

/* ===== 2026-12-08 No native <select> anywhere (Candace: 「不應該出現原生」).
   Every <select> becomes the design-system Dropdown: a button plus a listbox opened in the top layer (popover).
   The <select> stays in the page, hidden, so page code that reads .value or listens for "change" keeps working.
   Rules from DS Dropdown README: selected = light blue + check, keyboard row grey, hover follows the mouse,
   six rows then scroll, opens upward when there is no room, follows the button on scroll, cannot be cleared.
   Delete this block to roll back. Backup: scratchpad/bak-1208b ===== */
(function () {
  if (window.__nsSelect) return; window.__nsSelect = 1;
  var css = document.createElement('style');
  css.textContent =
    'select.ns-native{display:none!important}' +
    '.ns-btn{display:inline-flex;align-items:center;justify-content:space-between;gap:8px;height:36px;min-width:0;padding:0 10px 0 12px;border:1px solid var(--line);border-radius:var(--radius-sm);background:var(--surface);font:inherit;font-size:var(--text-md);color:var(--ink-strong);text-align:left;white-space:nowrap;cursor:pointer}' +
    '.ns-btn:hover{border-color:var(--line-hover)}' +
    '.ns-btn:focus-visible{outline:none;border-color:var(--brand);box-shadow:var(--shadow-focus)}' +
    '.ns-btn[aria-expanded="true"]{border-color:var(--brand);box-shadow:var(--shadow-focus)}' +
    '.ns-btn.bad,.tg-err .ns-btn{border-color:var(--danger)}' +
    '.ns-btn:disabled{background:var(--surface-disabled);color:var(--ink-disabled);cursor:not-allowed;border-color:var(--line)}' +
    /* Width = the longest option, so the button does not jump when the value changes. */
    '.ns-tx{display:grid;min-width:0;overflow:hidden}' +
    '.ns-tx>span{grid-area:1/1;overflow:hidden;text-overflow:ellipsis}' +
    '.ns-tx>span[aria-hidden]{visibility:hidden;height:0}' +
    '.ns-btn.ns-ph .ns-tx>span:not([aria-hidden]){color:var(--ink-faint)}' +
    '.ns-chev{flex:none;color:var(--ink-muted);transition:transform .15s}' +
    '.ns-btn[aria-expanded="true"] .ns-chev{transform:rotate(180deg)}' +
    /* Form fields (.sp-in, .pp-in) keep their field height and fill the column. */
    '.ns-btn.sp-in,.ns-btn.pp-in{display:flex;width:100%}' +
    '.ns-btn.pp-in{height:38px;border-radius:var(--radius-md)}' +
    '.ns-menu{position:fixed;inset:auto;margin:0;padding:6px;list-style:none;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-md);box-shadow:var(--shadow-menu);overflow-y:auto;overscroll-behavior:contain;font-family:var(--font-sans);font-size:var(--text-md);color:var(--ink-body);box-sizing:border-box}' +
    '.ns-menu:not(:popover-open){display:none}' +
    '.ns-opt{display:flex;flex:none;align-items:center;justify-content:space-between;gap:8px;min-height:36px;padding:8px 10px;line-height:1.4;border-radius:var(--radius-sm);cursor:pointer;box-sizing:border-box}' +
    '.ns-opt+.ns-opt{margin-top:2px}' +
    '.ns-opt.act{background:var(--surface-muted)}' +
    '.ns-opt:not(.sel):hover{background:var(--surface-muted)}' +
    '.ns-menu:hover .ns-opt.act:not(.sel):not(:hover){background:transparent}' +
    '.ns-opt.sel{background:var(--surface-active);color:var(--ink);font-weight:600}' +
    '.ns-opt svg{flex:none;color:var(--brand)}' +
    '@media (prefers-reduced-motion:reduce){.ns-chev{transition:none}}';
  document.head.appendChild(css);

  var CHEV = '<svg class="ns-chev" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"></path></svg>';
  var CHECK = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"></path></svg>';
  var VAL = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value');
  var IDX = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'selectedIndex');
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var uid = 0, menu = null, cur = null, act = -1, placed = false;

  function choices(s) { return Array.prototype.filter.call(s.options, function (o) { return o.value !== '' && !o.disabled && !o.hidden; }); }

  function sync(s) {
    var b = s.__nsBtn; if (!b) return;
    var o = s.options[IDX.get.call(s)], ph = !o || o.value === '';
    var txt = o ? o.text : '';
    b.innerHTML = '<span class="ns-tx"><span>' + esc(txt) + '</span>' + Array.prototype.map.call(s.options, function (x) { return '<span aria-hidden="true">' + esc(x.text) + '</span>'; }).join('') + '</span>' + CHEV;
    b.classList.toggle('ns-ph', ph);
    b.classList.toggle('bad', s.classList.contains('bad'));
    b.disabled = s.disabled;
    if (s.__nsLabel) b.setAttribute('aria-label', s.__nsLabel + ', ' + txt);
  }

  function enhance(s) {
    if (s.__nsBtn || s.multiple) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'ns-btn ' + Array.prototype.filter.call(s.classList, function (c) { return c !== 'ns-native' && c !== 'bad'; }).join(' ');
    b.id = (s.id || 'ns' + (++uid)) + '-btn';
    b.setAttribute('aria-haspopup', 'listbox');
    b.setAttribute('aria-expanded', 'false');
    var lab = s.id && document.querySelector('label[for="' + s.id + '"]');
    if (lab) lab.htmlFor = b.id;
    s.__nsLabel = s.getAttribute('aria-label') || (lab && lab.textContent.replace('*', '').trim()) || '';
    s.__nsBtn = b; b.__nsSel = s;
    s.classList.add('ns-native');
    s.setAttribute('tabindex', '-1');
    s.parentNode.insertBefore(b, s.nextSibling);
    s.focus = function () { b.focus(); };
    s.addEventListener('click', function () { if (!b.disabled) b.click(); });
    /* Page code that sets select.value directly also updates the button. */
    Object.defineProperty(s, 'value', { configurable: true, get: function () { return VAL.get.call(s); }, set: function (v) { VAL.set.call(s, v); sync(s); } });
    Object.defineProperty(s, 'selectedIndex', { configurable: true, get: function () { return IDX.get.call(s); }, set: function (v) { IDX.set.call(s, v); sync(s); } });
    new MutationObserver(function () { sync(s); }).observe(s, { attributes: true, attributeFilter: ['disabled', 'class'], childList: true, subtree: true });
    sync(s);
    b.addEventListener('click', function () { if (cur === s) close(true); else open(s); });
    b.addEventListener('keydown', function (e) { key(s, e); });
  }

  function getMenu() {
    if (menu) return menu;
    menu = document.createElement('ul');
    menu.className = 'ns-menu'; menu.setAttribute('role', 'listbox'); menu.id = 'ns-menu';
    menu.setAttribute('popover', 'manual');
    document.body.appendChild(menu);
    menu.addEventListener('mousedown', function (e) { e.preventDefault(); });
    menu.addEventListener('click', function (e) { var li = e.target.closest('.ns-opt'); if (li) pick(+li.dataset.i); });
    return menu;
  }

  function place() {
    if (!cur) return;
    var b = cur.__nsBtn, r = b.getBoundingClientRect(), m = menu;
    if (!b.isConnected || r.width === 0) { close(); return; }
    var vw = document.documentElement.clientWidth, vh = window.innerHeight;
    /* 2026-12-08 menu is as wide as its longest option (no squeezed two-line rows), never narrower than the button. */
    m.style.maxHeight = ''; m.style.width = 'max-content';
    var w = Math.min(Math.max(r.width, 200, Math.ceil(m.getBoundingClientRect().width) + 16), vw - 24);
    m.style.width = w + 'px';
    var rowH = 38, full = Math.min(m.scrollHeight + 2, 6 * rowH + 14); /* +2 = menu border */
    var below = vh - r.bottom - 12, above = r.top - 12;
    /* Not enough room either way: scroll the page once, just enough for the menu to open below in full. */
    if (!placed && below < full && above < full) {
      var y0 = window.scrollY; window.scrollBy(0, Math.min(full - below + 6, r.top - 80));
      if (window.scrollY !== y0) { placed = true; place(); return; }
    }
    placed = true;
    var up = below < full && above > below;
    var h = Math.min(full, up ? above - 6 : below - 6);
    m.style.maxHeight = Math.max(h, rowH + 12) + 'px';
    m.style.top = (up ? r.top - 6 - m.offsetHeight : r.bottom + 6) + 'px';
    /* Menu wider than a small button: right edges line up (DS Dropdown, Store button 2026-12-07). */
    var left = Math.min(r.right - w, vw - 12 - w); if (left < 12) left = 12;
    m.style.left = left + 'px';
  }

  function open(s) {
    if (s.disabled) return;
    close();
    var m = getMenu(), list = choices(s);
    cur = s; m.__list = list;
    m.setAttribute('aria-label', s.__nsLabel || 'Options');
    var v = VAL.get.call(s);
    act = Math.max(0, list.findIndex(function (o) { return o.value === v && o.selected; }));
    m.innerHTML = list.map(function (o, i) {
      var sel = o.selected && o.value !== '';
      return '<li class="ns-opt' + (sel ? ' sel' : '') + (i === act ? ' act' : '') + '" id="ns-o' + i + '" role="option" aria-selected="' + sel + '" data-i="' + i + '"><span>' + esc(o.text) + '</span>' + (sel ? CHECK : '') + '</li>';
    }).join('');
    try { m.showPopover(); } catch (e) {}
    placed = false; place();
    s.__nsBtn.setAttribute('aria-expanded', 'true');
    s.__nsBtn.setAttribute('aria-controls', 'ns-menu');
    mark();
  }

  function mark() {
    if (!menu) return;
    Array.prototype.forEach.call(menu.children, function (li, i) { li.classList.toggle('act', i === act); });
    var li = menu.children[act];
    if (li) { cur.__nsBtn.setAttribute('aria-activedescendant', li.id); var t = li.offsetTop, bt = t + li.offsetHeight; if (t < menu.scrollTop) menu.scrollTop = t - 6; else if (bt > menu.scrollTop + menu.clientHeight) menu.scrollTop = bt - menu.clientHeight + 6; }
  }

  function close(focus) {
    if (!cur) return;
    var b = cur.__nsBtn; cur = null;
    b.setAttribute('aria-expanded', 'false'); b.removeAttribute('aria-activedescendant');
    try { menu.hidePopover(); } catch (e) {}
    if (focus && b.isConnected) b.focus();
  }

  function pick(i) {
    var s = cur, o = menu.__list[i]; if (!s || !o) return;
    var changed = !o.selected;
    IDX.set.call(s, o.index); sync(s);
    close(true);
    if (changed) { s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true })); }
  }

  function key(s, e) {
    var k = e.key, isOpen = cur === s;
    if (!isOpen) {
      if (k === 'ArrowDown' || k === 'ArrowUp' || k === 'Enter' || k === ' ') { e.preventDefault(); open(s); }
      return;
    }
    var n = menu.__list.length;
    if (k === 'ArrowDown') { e.preventDefault(); act = Math.min(n - 1, act + 1); mark(); }
    else if (k === 'ArrowUp') { e.preventDefault(); act = Math.max(0, act - 1); mark(); }
    else if (k === 'Home') { e.preventDefault(); act = 0; mark(); }
    else if (k === 'End') { e.preventDefault(); act = n - 1; mark(); }
    else if (k === 'Enter' || k === ' ') { e.preventDefault(); pick(act); }
    else if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); }
    else if (k === 'Tab') close();
  }

  document.addEventListener('mousedown', function (e) {
    if (!cur) return;
    if (menu.contains(e.target) || cur.__nsBtn.contains(e.target)) return;
    close();
  }, true);
  window.addEventListener('scroll', function (e) { if (cur && !(menu.contains(e.target))) place(); }, true);
  window.addEventListener('resize', function () { if (cur) place(); });

  function scan(root) { (root.querySelectorAll ? root : document).querySelectorAll('select').forEach(enhance); if (root.tagName === 'SELECT') enhance(root); }
  function start() {
    scan(document);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) scan(n); }); });
      if (cur && !cur.isConnected) close();
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* ===== 2026-12-08 Every search field gets the clear button (Candace: 「search bar 應該都會有 clear button，全站檢查」).
   Same look and behaviour as the Claims list search (.clr): round 26px ✕ inside the right edge, shown only while there is text,
   clearing also tells the field's own listeners (input event) and keeps the focus in the field.
   Fields that already have a .clr are left alone. Delete this block to roll back. ===== */
(function () {
  if (window.__sxClear) return; window.__sxClear = 1;
  var css = document.createElement('style');
  css.textContent =
    '.sx-wrap{position:relative}' +
    '.sx-clr{position:absolute;right:6px;top:50%;width:26px;height:26px;margin-top:-13px;padding:0;border:0;border-radius:var(--radius-round);background:transparent;color:var(--ink-muted);display:flex;align-items:center;justify-content:center;cursor:pointer}' +
    '.sx-clr:hover{background:var(--surface-icon-hover);color:var(--ink)}' +
    '.sx-clr[hidden]{display:none}' +
    '.sx-clr svg{position:static!important}' +
    'input.sx-has{padding-right:34px!important}' +
    'input[type=search]::-webkit-search-cancel-button{-webkit-appearance:none;appearance:none}';
  document.head.appendChild(css);
  var X = '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>';
  var VAL = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  function add(i) {
    if (i.__sx || i.type === 'hidden' || i.readOnly) return;
    var p = i.parentElement; if (!p || p.querySelector(':scope > .clr')) { i.__sx = 1; return; }
    i.__sx = 1;
    if (getComputedStyle(p).position === 'static') p.classList.add('sx-wrap');
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'sx-clr'; b.innerHTML = X;
    b.setAttribute('aria-label', 'Clear search');
    i.classList.add('sx-has');
    i.insertAdjacentElement('afterend', b);
    function sync() { b.hidden = !VAL.get.call(i); }
    /* Page code that sets input.value directly also shows or hides the button. */
    Object.defineProperty(i, 'value', { configurable: true, get: function () { return VAL.get.call(i); }, set: function (v) { VAL.set.call(i, v); sync(); } });
    i.addEventListener('input', sync);
    b.addEventListener('mousedown', function (e) { e.preventDefault(); });
    b.addEventListener('click', function () {
      VAL.set.call(i, ''); sync();
      i.dispatchEvent(new Event('input', { bubbles: true }));
      i.dispatchEvent(new Event('change', { bubbles: true }));
      /* Some lists re-render the field on input; put the focus in whichever field is there now. */
      var now = i.id && document.getElementById(i.id); (now && now.isConnected ? now : i).focus();
    });
    sync();
  }
  var SEL = 'input[type=search], .search input, .pp-search input';
  function scan(root) { if (root.matches && root.matches(SEL)) add(root); if (root.querySelectorAll) root.querySelectorAll(SEL).forEach(add); }
  function start() {
    scan(document);
    new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) scan(n); }); }); })
      .observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* ===== 2026-12-08 View as lives in the account menu (Candace), prototype only.
   The avatar shows the role's short name on its own pale colour, so the current role is always visible.
   Roles are grouped Internal / External. Picking one reloads the page as that role (Home if the role cannot open it).
   Colours are prototype-only, not design tokens: pale backgrounds with dark text, no plain green or red (those mean status).
   Replaces the title-row View as on Home and module pages. Delete this block to roll back; backups in scratchpad/bak-1208e/. ===== */
(function () {
  var N = window.SP_NAV; if (!N) return;
  var META = {
    ops: ['SO', '#e3ecfb', '#1d4f91'], quality: ['QA', '#efe6fb', '#5b2f91'], approver: ['AP', '#fdebd9', '#8a4310'],
    finance: ['FI', '#dff1f3', '#155e63'], logistics: ['PL', '#f3ecdf', '#6b4c1d'], bom: ['BO', '#e6e9fb', '#3a3f91'],
    content: ['CO', '#fbe5f1', '#8a2059'], admin: ['AD', '#e9edf2', '#334155'], dealer: ['DL', '#f1f4d6', '#55601a']
  };
  N.meta = META; /* shared with the page walkthrough */
  var GROUPS = [['Internal', ['ops', 'quality', 'approver', 'finance', 'logistics', 'bom', 'content', 'admin']], ['External', ['dealer']]];
  var PAGE = { 'home.html': 'home', 'index.html': 'claims', 'ticket.html': 'claims', 'bom.html': 'bom', 'parts.html': 'parts', 'docs.html': 'docs', 'firmware.html': 'fw', 'admin.html': 'admin' };
  var name = function (id) { return (N.roles.filter(function (r) { return r.id === id; })[0] || {}).name || id; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var css = document.createElement('style');
  css.textContent =
    '.top .round.ava.va-ava,.top .round.ava.va-ava:hover{padding:0;display:inline-flex;align-items:center;justify-content:center;background:var(--va-bg);color:var(--va-fg);font:700 var(--text-sm)/1 var(--font-sans);letter-spacing:.02em;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--va-fg) 18%,transparent)}' +
    '.top .round.ava.va-ava:hover{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--va-fg) 40%,transparent)}' +
    '.va{padding:14px 16px 12px;border-bottom:1px solid var(--line-divider);font-family:var(--font-sans)}' +
    '.pf-store{display:flex;flex-direction:column;gap:1px;font-size:var(--text-sm);color:var(--ink-muted)}.pf-store b{font-size:var(--text-md);font-weight:600;color:var(--ink)}' +
    '.va-h{display:flex;align-items:center;gap:8px;margin-bottom:10px;font-size:var(--text-sm);font-weight:600;color:var(--ink)}' +
    '.va-h .va-tag{font-size:var(--text-xs);font-weight:600;line-height:18px;padding:0 6px;border-radius:var(--radius-xs);border:1px dashed var(--line-hover);color:var(--ink-muted)}' +
    '.va-g{font-size:var(--text-xs);font-weight:600;color:var(--ink-muted);margin:8px 0 4px}' +
    '.va-g:first-of-type{margin-top:0}' +
    '.va-l{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:2px 4px;margin:0;padding:0;list-style:none}' +
    '.va-o{width:100%;display:flex;align-items:center;gap:8px;min-height:36px;padding:4px 8px 4px 6px;border:0;border-radius:var(--radius-sm);background:none;font:500 var(--text-sm)/1.3 var(--font-sans);color:var(--ink-body);text-align:left;cursor:pointer}' +
    '.va-o:hover{background:var(--surface-muted)}' +
    '.va-o[aria-pressed="true"]{background:var(--surface-active);color:var(--ink);font-weight:600}' +
    '.va-o b{flex:none;display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:999px;font-size:11px;font-weight:700;letter-spacing:.02em}' +
    '.va-o span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}';
  document.head.appendChild(css);
  function go(id) {
    N.setRole(id);
    var f = (location.pathname.split('/').pop() || 'index.html').toLowerCase(), pg = PAGE[f];
    if (pg && N.visible(id).indexOf(pg) < 0) { location.href = 'home.html?as=' + id; return; }
    var q = new URLSearchParams(location.search); q.set('as', id);
    location.href = location.pathname + '?' + q.toString() + location.hash;
  }
  function start() {
    var root = document.getElementById('profile'), ava = root && root.querySelector('.round.ava'), pop = root && root.querySelector('.pf-pop');
    if (!ava || !pop) return;
    var r = N.getRole(), m = META[r] || ['?', '#e9edf2', '#334155'];
    ava.classList.add('va-ava'); ava.style.setProperty('--va-bg', m[1]); ava.style.setProperty('--va-fg', m[2]);
    ava.innerHTML = '<span aria-hidden="true">' + m[0] + '</span>';
    ava.setAttribute('aria-label', 'Account, viewing as ' + name(r));
    var sec = document.createElement('div'); sec.className = 'va';
    sec.innerHTML = '<div class="va-h"><span class="va-tag">Prototype</span>View as</div>' + GROUPS.map(function (g) {
      return '<div class="va-g">' + g[0] + '</div><ul class="va-l" role="group" aria-label="' + g[0] + ' roles">' + g[1].map(function (id) {
        var x = META[id];
        return '<li><button type="button" class="va-o" data-va="' + id + '" aria-pressed="' + (id === r) + '"><b style="background:' + x[1] + ';color:' + x[2] + '" aria-hidden="true">' + x[0] + '</b><span>' + esc(name(id)) + '</span></button></li>';
      }).join('') + '</ul>';
    }).join('');
    pop.insertBefore(sec, pop.firstChild);
    /* 2026-12-09 a dealer sees which store they work for (one line, read-only). Store name is sample data; switching stores is not designed (BRD silent). */
    if (r === 'dealer') { var pb = pop.querySelector('.pf-body'); if (pb) pb.insertAdjacentHTML('afterbegin', '<div class="pf-store"><span>Store</span><b>GOS store 1</b></div>'); }
    sec.addEventListener('click', function (e) { var b = e.target.closest('[data-va]'); if (!b) return; var id = b.getAttribute('data-va'); if (id === r) return; go(id); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* ===== 2026-12-09 fade under the sticky title bar (page title, or the claim header on a claim page), every page.
   When the page has scrolled, a 32px fade from the page colour to clear sits under the bar, so the background meets it softly instead of with a hard line.
   It lives inside <main> (z 4), under stuck card tops (z 5–6). Desktop only (1201px+). The Claims list is left out: its stuck summary and tools already run into the table.
   Delete this block to undo. ===== */
(function () {
  function start() {
    var bar = document.querySelector('.ptitle, .cr-head'), mn = [].filter.call(document.querySelectorAll('main'), function (m) { return m.offsetHeight > 0; })[0];
    var pg = (location.pathname.split('/').pop() || 'index.html').toLowerCase(); if (!bar || !mn || pg === 'index.html') return;
    var st = document.createElement('style');
    st.textContent = '.sp-fade{position:fixed;left:0;right:0;top:var(--sp-fade-top,132px);height:32px;z-index:4;pointer-events:none;background:linear-gradient(var(--page-wash),transparent);opacity:0;transition:opacity .15s}' +
      '.sp-scrolled .sp-fade{opacity:1}@media (max-width:1200px){.sp-fade{display:none}}';
    document.head.appendChild(st);
    var f = document.createElement('div'); f.className = 'sp-fade'; f.setAttribute('aria-hidden', 'true'); mn.appendChild(f);
    var upd = function () { f.style.setProperty('--sp-fade-top', Math.round(bar.getBoundingClientRect().bottom) + 'px'); document.documentElement.classList.toggle('sp-scrolled', window.scrollY > 0); };
    window.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* ===== 2026-12-22 Page skeleton (Candace: every tab shows a skeleton while it loads, like Claims).
   While the page's own is-loading class is on (about 0.9 s, it stands in for the API), the data areas keep their lines and headers,
   their text turns into grey bars at the same place, then the content fades in. Toolbars, page titles and table headers stay real.
   Claims has its own skeleton rows; the AI card on Service BOM has its own loading. Rollback: scratchpad/bak-1208f/nav.js.before-1222a ===== */
(function () {
  var root = document.documentElement; if (!root.classList.contains('is-loading')) return;
  var AREAS = ['.hp-q .hp-list', '.sp-pick', '.sp-pw table.sp-t > tbody', '.bm-list .bt', ':is(.sp-split, main) > section.sp-card:not(.bm-list) > .sp-head', ':is(.sp-split, main) > section.sp-card:not(.bm-list) > :not(.sp-head):not(.bm-sc)', '.bm-sc > :not(.bm-empty)', '.bm-empty > :not(.bm-sug)', '.sp-ptitle .sp-tn'];
  var BOX = 'img,.sp-tag,.sp-btn,.sp-in,.ph,.sp-tn,.bt-th,.dc-dot,.sp-pick li > span:last-child';
  var css = document.createElement('style');
  css.textContent = '.pg-sk,.pg-sk *{color:transparent!important;text-decoration-color:transparent!important;pointer-events:none}.pg-sk img,.pg-sk svg,.pg-sk input::placeholder{visibility:hidden}' +
    '.pg-skb{background:transparent!important;box-shadow:none!important;border-color:transparent!important}' +
    '.pg-skl{position:absolute;inset:0;pointer-events:none;z-index:1}.pg-skl i{position:absolute;display:block;border-radius:var(--radius-sm);background:linear-gradient(90deg,var(--line-row) 25%,var(--surface-soft) 50%,var(--line-row) 75%);background-size:200% 100%;animation:pgSk 1.2s linear infinite}' +
    '@keyframes pgSk{from{background-position:200% 0}to{background-position:-200% 0}}.pg-in{animation:pgIn .25s ease-out}@keyframes pgIn{from{opacity:0}}' +
    '@media (prefers-reduced-motion:reduce){.pg-skl i,.pg-in{animation:none}}';
  document.head.appendChild(css);
  var made = [];
  /* closed groups (details) still report boxes, so anything not drawn is skipped */
  var seen = function (e) { return e.checkVisibility ? e.checkVisibility({ contentVisibilityAuto: true, visibilityProperty: true }) : !!e.offsetWidth; };
  var hold = function (el) { var c = el; while (c && /^(TBODY|THEAD|TR|TD|TH|TABLE|UL|OL|LI|SPAN|I|B)$/.test(c.tagName)) c = c.parentElement; return c; };
  var clear = function () { made.forEach(function (m) { if (m.l.parentNode) m.l.remove(); if (m.pos != null) m.c.style.position = m.pos; }); made = []; [].forEach.call(document.querySelectorAll('.pg-sk,.pg-skb'), function (x) { x.classList.remove('pg-sk', 'pg-skb'); }); };
  var build = function () {
    if (!root.classList.contains('is-loading')) return; clear();
    var els = []; AREAS.forEach(function (s) { [].forEach.call(document.querySelectorAll(s), function (x) { if (x.offsetWidth && els.indexOf(x) < 0 && !x.closest('[aria-busy="true"]')) els.push(x); }); });
    els.forEach(function (el) {
      var c = hold(el); if (!c) return; var m = { c: c, l: null, pos: null };
      if (getComputedStyle(c).position === 'static') { m.pos = c.style.position; c.style.position = 'relative'; }
      var cr = c.getBoundingClientRect(), ox = cr.left + c.clientLeft - c.scrollLeft, oy = cr.top + c.clientTop - c.scrollTop, bars = [];
      var add = function (r, h, box) { if (r.width < 2 || r.height < 2 || bars.length > 500) return; var hh = box ? r.height : Math.min(14, Math.max(8, Math.round(r.height * .6))); bars.push([r.left - ox, r.top - oy + (r.height - hh) / 2, r.width, hh, box]); };
      var boxes = [].slice.call(el.querySelectorAll(BOX)).filter(function (b) { return b.offsetWidth && seen(b) && !b.closest('[aria-busy="true"]'); }); if (el.matches(BOX)) boxes.push(el);
      boxes.forEach(function (b) { b.classList.add('pg-skb'); add(b.getBoundingClientRect(), 0, getComputedStyle(b).borderRadius); });
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n, rg = document.createRange();
      while ((n = w.nextNode())) {
        if (!n.nodeValue.trim()) continue; var p = n.parentElement; if (!p || !seen(p) || p.closest('[aria-busy="true"]') || boxes.some(function (b) { return b.contains(p); })) continue;
        rg.selectNodeContents(n); [].forEach.call(rg.getClientRects(), function (r) { add(r); });
      }
      el.classList.add('pg-sk');
      m.l = document.createElement('div'); m.l.className = 'pg-skl'; m.l.setAttribute('aria-hidden', 'true');
      m.l.innerHTML = bars.map(function (b) { return '<i style="left:' + b[0].toFixed(1) + 'px;top:' + b[1].toFixed(1) + 'px;width:' + b[2].toFixed(1) + 'px;height:' + b[3].toFixed(1) + 'px' + (b[4] ? ';border-radius:' + b[4] : '') + '"></i>'; }).join('');
      c.appendChild(m.l); m.el = el; made.push(m);
    });
  };
  var done = function () { var els = made.map(function (m) { return m.el; }); clear(); els.forEach(function (x) { if (x.isConnected) { x.classList.add('pg-in'); setTimeout(function () { x.classList.remove('pg-in'); }, 300); } }); };
  new MutationObserver(function () { if (!root.classList.contains('is-loading') && made.length) done(); }).observe(root, { attributes: true, attributeFilter: ['class'] });
  var go = function () { requestAnimationFrame(build); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (root.classList.contains('is-loading')) build(); });
  window.addEventListener('resize', function () { if (root.classList.contains('is-loading')) build(); });
})();
