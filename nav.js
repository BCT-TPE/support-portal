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
      { k: 'SDP-113', page: 'fw', id: 'SDP-113', rev: '1.13', t: 'SyncDrive Pro motor 1.13', what: 'Sent for review', who: 'Jack Kirby', when: '1 day ago' }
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
  function toast(msg, kind) {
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
    clearTimeout(window.__wcToastT); window.__wcToastT = setTimeout(function () { var e = document.getElementById('wc-toast'); if (e) e.remove(); }, 4000);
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
    if (role === 'dealer' && /all stores|other store|every store/.test(t)) return { p: ['I can only show claims from your own store, GOS store 1. Claims from other stores are not available to your account.'], s: [], refuse: true };
    /* 2026-12-15 A+B: rear hub repair question. Without a serial, ask for it first (BRD: ask when information is missing). */
    if (role !== 'dealer' && (aiPending === 'hub' || /grind|skip|slip/.test(t))) {
      var ser = /\b(?=[a-z0-9]*\d)(?=[a-z0-9]*[a-z])[a-z0-9]{7,12}\b/i.exec(q);
      if (!ser) { aiPending = 'hub'; return { p: ['Which bike is it exactly? The serial number lets me check the right hub, the BOM revision and any bulletins.'], s: [], ask: true }; }
      aiPending = '';
      if (ser[0].toUpperCase() === 'G7GF06144') return { rich: true, p: [], s: [] };
      return { p: ['I could not find serial ' + ser[0].toUpperCase() + ' in the product registry, so I will not guess which hub it has.', 'Check the number on the frame, under the bottom bracket.'], s: [], none: true };
    }
    if (/512a/.test(t)) {
      if (role === 'dealer') return { p: ['TK-26-11-512A is with Giant’s service team. It was submitted on Nov 03, 2026 and nobody has picked it up yet.', 'Giant still needs the purchase receipt. You can add it in the claim conversation.'], s: [src('Claim TK-26-11-512A', 'ticket.html?id=TK-26-11-512A&phase=0', 'Updated today')] };
      return { p: ['TK-26-11-512A is a rear hub noise claim from GOS store 1 on a Defy Advanced 3 2021. It is in Verification & Judgement, nobody owns it, and the deadline of Nov 17 has passed.', 'Triage flags a missing purchase receipt and a possible duplicate on the same frame number. Service BOM Revision C is locked on the claim.', 'My reading: the bulletin SB-26-014 describes the same symptom, so the freehub body is the likely cause. Quality should confirm.'], s: [src('Claim TK-26-11-512A', 'ticket.html?id=TK-26-11-512A&phase=0', 'Updated today'), src('Bulletin SB-26-014', 'docs.html#SB-26-014', 'Rev 1 · Oct 28, 2026'), src('Service BOM · Defy Advanced 3', 'bom.html#defy', 'Revision C')] };
    }
    if (/substitut|replace|r29|which boms/.test(t)) return { p: ['R.Hub R29-R (1520-R29R-0001) is obsolete. In the released Defy Advanced 3 2021 BOM, Revision C, it has no approved substitute yet.', 'Revision D is in review. It proposes R.Hub M629-R (1520-M629R-0001) for disc 142x12 frames, together with freehub body 1529-165DQ2-03.', 'Until Revision D is approved, using the M629-R hub on a claim needs a technical decision from the BOM owner.'], s: [src('Service BOM · Defy Advanced 3 2021', 'bom.html#defy', 'Revision C released · Revision D in review'), src('Parts · 1520-M629R-0001', 'parts.html#1520-M629R-0001', 'Stock data 3 h old')] };
    if (/m629|stock|available|warehouse/.test(t)) return { p: ['R.Hub M629-R (1520-M629R-0001): 0 available in EU Central, 0 in EU West after reservations, and 100 in Taiwan HQ. 40 are expected in EU Central on Dec 04, 2026.', 'These numbers are from 07:40 because the inventory system is not responding. Do not promise a date from them.'], s: [src('Parts · 1520-M629R-0001', 'parts.html#1520-M629R-0001', 'Data from 07:40')], stale: true };
    // Dealers only see dealer-shared documents, so the internal guide GD-0207 is left out of their answer (2026-11-26).
    if (/manual|guide|freehub|document|withdrawn/.test(t) && role === 'dealer') return { p: ['For a freehub that skips under load, use bulletin SB-26-014. It covers Defy Advanced 3 2021 and Defy Advanced 2 2021.', 'The full service guide is for Giant service staff. If the bulletin does not fix it, ask Service Ops in the claim conversation.'], s: [src('Bulletin SB-26-014', 'docs.html#SB-26-014', 'Rev 1 · Oct 28, 2026')] };
    if (/manual|guide|freehub|document|withdrawn/.test(t)) return { p: ['Freehub service guide R29-R, Revision 3, is the current published version. Revision 4 was returned by the reviewer.', 'For the skipping symptom there is also bulletin SB-26-014. Hydraulic brake bleeding GD-0150 Rev 4 was withdrawn on Sep 30, 2026.'], s: [src('Guide GD-0207 · Rev 3', 'docs.html#GD-0207', 'Published Jun 02, 2026'), src('Bulletin SB-26-014', 'docs.html#SB-26-014', 'Rev 1 · Oct 28, 2026')] };
    if (/firmware|pilot|download/.test(t)) return { p: role === 'dealer' ? ['Your store can download SyncDrive Pro 1.12, RideControl Go 2.3.0 and EnergyPak BMS 3.2. RideControl Go 2.4.1 is a pilot release and is not available to your store.'] : ['RideControl Go 2.4.1 is in pilot for 12 stores. SyncDrive Pro 1.11 was withdrawn on Oct 21, 2026 because of a cold-start fault; use 1.12.'], s: [src('Firmware', 'firmware.html', 'Release list')] };
    if (/unassigned|oldest/.test(t) && C && window.TG_OWNERS) {
      var un = C.filter(function (c) { return c[1] === 0 && !window.TG_OWNERS.ownerOf(c[0], c[1]); }).sort(function (a, b) { return new Date(a[5]) - new Date(b[5]); });
      return { p: [un.length + ' claims in Verification & Judgement have no owner. The oldest are ' + un.slice(0, 3).map(function (c) { return c[0] + ' (' + c[2] + ', ' + c[5] + ')'; }).join(', ') + '.'], s: [src('Claims list', 'index.html', 'Updated today')] };
    }
    if (/credit|erp|post/.test(t) && C) {
      var w = C.filter(function (c) { return c[4].indexOf('credit awaiting approval') > -1; }).length, e = C.filter(function (c) { return c[4].indexOf('Approved, awaiting ERP') > -1; }).length;
      return { p: [w + ' credits are waiting for approval and ' + e + ' approved credits have not been confirmed by ERP yet.'], s: [src('Claims list', 'index.html', 'Updated today'), src('Admin · Integration errors', 'admin.html#err', '')] };
    }
    return { p: ['I could not find a reliable answer in the sources you can see, so I will not guess.', 'Try naming a model, a part number or a claim number. For anything else, ask Service Ops in the claim conversation.'], s: [], none: true };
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
    bom: { id: 'Service BOM', pg: '', url: 'bom.html?hl=152A-11SP12-01,152C-ACCESO-02#defy' }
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
  function aiCard() {
    return '<div class="ai-card"><div class="ai-top"><span class="ai-kind">Known issue</span><h4>Replace the freehub body and the bearing set.' + aiCite('sb') + '</h4><p>The hub shell can stay unless the ratchet teeth are rounded.</p></div>' +
      '<div class="ai-fact" data-ai-doc="sbw" role="link" tabindex="0" aria-label="Covered by warranty. Open the warranty line in SB-26-014"><span class="ic">' + AI_SHIELD + '</span><div><b>Covered by warranty' + aiCite('sb') + '</b><span>Bulletin SB-26-014, 2021 Defy Advanced 3</span></div>' + AI_GO + '</div>' +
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
    if (opts.inline === 'card') return aiCard();
    if (opts.inline) return aiSteps() + '<div class="ai-line"></div>' + AI_SRC;
    return '<div class="ai-ctx">Checked against ' + (opts.claim ? '<b>' + opts.claim + '</b> · ' : '') + '<b>G7GF06144</b> · Defy Advanced 3 2021 · XL · Rear hub R29-R</div>' +
      aiCard() + aiSteps() +
      /* Layer 3: other claims on this part, the reply for the customer, sources, follow-ups. */
      '<div class="ai-sim"><b>19 claims on R29-R hubs</b><a href="index.html?ids=' + AI_SIM_IDS + '&using=' + encodeURIComponent('R29-R hubs') + '">Open</a><span>10 closed · 7 approved, 3 rejected</span></div>' +
      '<div class="ai-acts"><button type="button" class="ai-btn" data-ai-copy><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"></rect><path d="M5 15V5a2 2 0 0 1 2-2h10"></path></svg>Copy reply for customer</button></div>' +
      '<div class="ai-copied"><b>Copied. Paste it into your reply to the customer:</b>Thanks for the details. This is a known issue on 2021 Defy Advanced 3 bikes: the freehub inside the rear hub wears and slips under load. Your Giant dealer can replace the freehub body and the bearings in one visit, and this repair is covered by Giant bulletin SB-26-014.</div>' +
      '<div class="ai-line"></div>' + AI_SRC +
      '<div class="ai-next"><button type="button" data-ai-q>What if the ratchet teeth are rounded?</button><button type="button" data-ai-q>Show the torque values</button><button type="button" data-ai-q>Write the reply in Hungarian</button></div>' +
      '<div class="fb">Was this right? <button type="button" data-ai-fb>Yes</button><button type="button" data-ai-fb>No</button></div>';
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
      window.open(d.url, '_blank'); aiSave({ open: !!aiEl() });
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
    var cp = t.closest('[data-ai-copy]'); if (cp) { var r = cp.closest('.sp-aim, .ai-wrap').querySelector('.ai-copied'); if (r) { r.classList.add('on'); aiSave(); } return; }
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
      if (a.rich) { wait.className = 'sp-aim bot rich'; wait.innerHTML = aiHubHtml(); } else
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
