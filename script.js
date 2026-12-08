/* ==========================================================
   EMC Solutions · script.js
   Vanilla JS (sin librerías): cargador, i18n ES/EN, bolsa IV,
   laboratorio anclado, escenas de scroll, WhatsApp y formulario.
   ========================================================== */
(function () {
  'use strict';

  /* ---------- WhatsApp: UNA sola constante (línea 1 = principal) ---------- */
  const WHATSAPP_LINEAS = [
    { id: 'l0', numero: '525524157969', etiqueta: '55 2415 7969' },
    { id: 'l1', numero: '525667156122', etiqueta: '56 6715 6122' },
    { id: 'l2', numero: '527411639875', etiqueta: '74 1163 9875' }
  ];

  const root = document.documentElement;
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const deskMQ = matchMedia('(min-width: 1024px)');
  const pinMQ = matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
  const HAS_WA = WHATSAPP_LINEAS.length > 0;
  if (!HAS_WA) root.classList.add('no-wa');

  /* ---------- Cargador (≤ 2.3 s) ---------- */
  (function loader() {
    const ld = $('#loader');
    if (!ld) return;
    const fill = $('#ldFill'), num = $('#ldNum');
    const DUR = reduce ? 450 : 1500;
    const t0 = performance.now();
    let done = false;
    function finish() {
      if (done) return; done = true;
      ld.classList.add('out');
      root.classList.add('hero-go');
      const wf = $('#waf');
      setTimeout(() => { ld.classList.add('gone'); }, reduce ? 50 : 800);
      setTimeout(() => { wf && wf.classList.add('show'); }, 900);
      setTimeout(() => { const b = $('#waBub'); if (b && HAS_WA) { b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 6000); } }, 7000);
    }
    function step(now) {
      const p = clamp((now - t0) / DUR);
      if (num) num.textContent = Math.round(p * 100);
      if (fill) fill.setAttribute('y', (94 - 86 * p).toFixed(1));
      if (p < 1) requestAnimationFrame(step); else finish();
    }
    requestAnimationFrame(step);
    setTimeout(finish, 2100); // respaldo
    setTimeout(() => root.classList.add('hero-go'), 2600);
  })();

  /* ---------- Datos de sueros ---------- */
  const BEN = [
    [['Hidrata tu cuerpo', 'Repone electrolitos', 'Combate la deshidratación'], ['Rehydrates your body', 'Restores electrolytes', 'Fights dehydration']],
    [['Fortalece el sistema inmunológico', 'Antioxidante poderoso'], ['Boosts immunity', 'Powerful antioxidant']],
    [['Mejora la energía', 'Reduce el estrés', 'Apoya el sistema nervioso'], ['Increases energy', 'Reduces stress', 'Supports nervous system']],
    [['Desintoxica el cuerpo', 'Aclara la piel', 'Antienvejecimiento'], ['Detoxifies the body', 'Brightens skin', 'Anti-aging']],
    [['Relaja músculos y nervios', 'Reduce el estrés', 'Previene calambres'], ['Relaxes muscles & nerves', 'Reduces stress', 'Prevents cramps']],
    [['Repone minerales esenciales', 'Equilibra el organismo'], ['Restores minerals', 'Balances your body']],
    [['Alivia síntomas', 'Fortalece defensas', 'Reduce la fatiga'], ['Relieves symptoms', 'Boosts immunity', 'Reduces fatigue']],
    [['Calma la mente', 'Reduce la ansiedad', 'Mejora el sueño'], ['Calms the mind', 'Reduces anxiety', 'Improves sleep']],
    [['Alivia la resaca', 'Repone líquidos y electrolitos'], ['Relieves hangover', 'Replenishes fluids & electrolytes']],
    [['Mejora el rendimiento', 'Reduce la fatiga', 'Acelera la recuperación'], ['Enhances performance', 'Reduces fatigue', 'Speeds recovery']],
    [['Fortalece tus defensas', 'Previene enfermedades', 'Aumenta la vitalidad'], ['Strengthens immunity', 'Prevents illness', 'Increases vitality']],
    [['Limpia tu organismo', 'Mejora la digestión', 'Aporta energía'], ['Purifies your body', 'Improves digestion', 'Boosts energy']],
    [['Rejuvenece tu piel', 'Combate el envejecimiento', 'Aporta antioxidantes'], ['Rejuvenates your skin', 'Fights aging', 'Provides antioxidants']],
    [['Mejora la apariencia', 'Hidrata la piel', 'Aporta luminosidad'], ['Enhances appearance', 'Hydrates skin', 'Adds radiance']],
    [['Cuida tu corazón', 'Mejora la circulación', 'Reduce el colesterol'], ['Supports heart health', 'Improves circulation', 'Helps reduce cholesterol']],
    [['Aumenta la energía', 'Mejora la concentración', 'Combate el cansancio'], ['Increases energy', 'Improves focus', 'Fights fatigue']],
    [['Alivia el dolor', 'Reduce la inflamación', 'Calma la migraña'], ['Relieves pain', 'Reduces inflammation', 'Soothes migraine']],
    [['Reduce el dolor', 'Relaja músculos', 'Mejora la calidad de vida'], ['Reduces pain', 'Relaxes muscles', 'Improves quality of life']]
  ];
  const SERUMS = $$('#labList li').map((li, i) => ({
    es: $('span', li).textContent.trim(),
    en: li.dataset.en,
    c: li.dataset.color,
    bes: BEN[i][0],
    ben: BEN[i][1]
  }));

  /* ---------- i18n ---------- */
  const I18N = {
    en: {
      skip: 'Skip to content', nav_aria: 'Main', menu_aria: 'Menu', band_aria: 'Featured services',
      n_sueros: 'IVs', n_obj: 'Goals', n_enf: 'Nursing', n_proc: 'Process', n_cob: 'Coverage', n_cont: 'Contact',
      cta_msg: 'Message us', cta_hero: 'I want my IV at home',
      h1sr: 'IV therapy and medical services at home, 24 hours a day in Mexico City and the State of Mexico. ',
      h1a: 'Restore your', h1b: 'without leaving home.',
      hero_sub: 'IV therapy and medical services at home, 24 hours a day in Mexico City and the State of Mexico. Every type of IV, delivered by trained staff in the comfort of your home.',
      cta_ver: 'Explore all IVs', md2: 'CDMX & Edomex', md3: 'Home service', pill3: 'Trained staff', swipe: 'Scroll',
      ld: 'Preparing your wellness…',
      mq1: 'IV therapy at home', mq2: 'Medical service at home', mq3: 'Mexico City & State of Mexico',
      mq4: 'Professional service', mq5: 'Immediate attention', mq6: 'Safety and trust', mq7: 'Experience', mq8: 'Trust',
      ey1: '01 · About us', man_h: 'Your health is our priority',
      man: 'Your <em>health</em> is our priority. We bring IV therapy and professional care to your <em>home</em>, at any hour, with trained staff committed to your <em>wellbeing</em>.',
      st1: 'care around the clock', st2: 'IVs in our catalog', st3: 'nursing services', st4: 'areas: CDMX & Edomex',
      cta_saber: "I'd like to know more on WhatsApp",
      ey2: '02 · IV Lab', lab_h: 'Every IV. <em>One made for you.</em>',
      lab_p: 'We handle every type of IV on the market. These are the 18 in our catalog.', lab_list: 'Catalog of 18 IVs',
      cta_suero: 'I want this IV', ey3: 'Goals', obj_h: 'What do you want to <em>achieve</em> today?',
      o1: 'Energy Boost', o1p: 'More energy', o2: 'Immunity', o2p: 'Strengthen your immune system', o3: 'Brain & Memory',
      o4: 'Anti-Aging', o5: 'Hydration', o5p: 'Deep hydration', o6: 'Performance', o7: 'Vitamins', o8: 'Sleep',
      o_preg: 'Ask about your IV', lo_quiero: 'I want this →',
      ey4: '03 · Nursing agency', enf_h: 'Professional care, trust and quality <em>attention</em>.',
      enf_p: 'We provide nursing services with trained staff committed to the wellbeing and care of every patient.',
      c1: 'Patient Care', c1p: 'Attentive, professional support for those who need it most.',
      c2: 'Medication Administration', c2p: 'Careful, timely administration by trained staff.',
      c3: 'Wound Care & Procedures', c3p: 'Nursing procedures in the comfort of your home.',
      c4: 'Home Care', c4p: 'We come to you, in CDMX and the State of Mexico, 24 hours a day.',
      cta_enf: 'I want nursing care at home',
      ey5: 'How it works', proc_h: 'As simple as a <em>message</em>.',
      s1: 'Message us on WhatsApp', s1p: 'Tell us if you need an IV, wound care or patient care.',
      s2: 'Choose your IV or service', s2p: 'We handle every type of IV on the market. We help you choose.',
      s3: 'We care for you at home', s3p: 'Trained staff, at any hour, in CDMX and the State of Mexico.',
      cta_proc: "I'm ready, let's start",
      cat_h: 'All IV serums available', view_full: 'View full size', cta_cat: 'Help me choose my IV', lb_aria: 'Enlarged catalog', close: 'Close',
      ey6: 'Coverage', cob_h: 'We come to your <em>door</em>, 24 hours a day.',
      cob_p: 'Medical services at home in Mexico City and the State of Mexico.', cta_zona: 'Do you cover my area? Ask us',
      pil_h: 'Your health, our priority.',
      p1: 'Professional Service', p1p: 'Trained and committed staff.',
      p2: 'Immediate Attention', p2p: 'Service 24 hours, 7 days a week.',
      p3: 'Safety and Trust', p3p: 'Your wellbeing in good hands.',
      ey7: 'FAQ', faq_h: 'We answer your <em>questions</em>.',
      q1: 'Do you operate 24 hours?', a1: 'Yes, we offer home service 24/7 in Mexico City and the State of Mexico.',
      q2: 'Which IVs do you offer?', a2: 'We handle every type of IV on the market. In our catalog: hydration, vitamin C, B-complex, glutathione, magnesium, minerals, cold & flu, stress relief, hangover relief, performance, immunity boost, detox, anti-aging, beauty glow, cardio care, energy boost, migraine relief and fibromyalgia relief.',
      q3: 'Do you offer nursing and patient care?', a3: 'Yes: patient care, medication administration, wound care and procedures, and home care.',
      q4: 'Which areas do you cover?', a4: 'Mexico City and the State of Mexico.',
      q5: 'How do I get information?', a5: 'Through WhatsApp, on either of our two lines.',
      cta_duda: 'I still have a question',
      ey8: 'Contact', con_h: "I'm ready to <em>feel better</em>.", con_p: 'Tell us what you need and we will answer you on WhatsApp.',
      chip_con: '24/7 · CDMX & Edomex', linea1: 'Line 1', linea2: 'Line 2',
      form_aria: 'Contact form', f_nombre: 'Name *', f_err: 'Please enter your name to continue.',
      f_serv: 'Service', sv1: 'IV at home', sv2: 'Nursing', sv3: 'Patient care', sv4: 'Other',
      f_suero: 'IV of interest', todos: 'All / Not sure yet', f_zona: 'Area', edomex: 'State of Mexico',
      f_col: 'Neighborhood or municipality', f_msg: 'Message (optional)', f_linea: 'Write to',
      cta_form: "I'm ready, open WhatsApp", f_note: 'WhatsApp will open with your message ready to send.',
      foot_aria: 'Footer', slogan: 'Your health, our priority',
      legal: 'Information is for guidance only. Services are provided by trained staff.',
      up: 'Back to top', wa_bub: 'Can we help?', wa_aria: 'WhatsApp',
      cdmx: 'Mexico City', mob_aria: 'Mobile', linea3: 'Line 3',
      pres_h: 'Hangover <em>IV drips</em> delivered to your door',
      pres_sub: 'Every type of IV you need, available 24/7 in the comfort of your home or hotel suite.',
      pres_t2: 'Hotels & hotel zone', pres_cta: 'Get your hangover IV',
      alt_mujer: 'Woman receiving IV therapy in the comfort of her home with EMC Solutions',
      alt_enf: 'Professional EMC Solutions nurse in a blue uniform, ready to care for you at home',
      alt_cat12: 'Catalog of 12 types of IVs and their benefits — EMC Solutions IV Therapy at Home',
      alt_cat18: 'Catalog of 18 types of IVs and their benefits — EMC Solutions IV Therapy at Home',
      alt_cat12b: 'Second catalog with 12 featured IVs from EMC Solutions',
      alt_lb: 'Enlarged EMC Solutions IV catalog'
    }
  };
  const MSG = {
    es: {
      general: 'Hola EMC Solutions, me gustaría recibir información sobre sus servicios.',
      hero: 'Hola EMC Solutions, quiero mi suero a domicilio. ¿Me pueden ayudar?',
      resaca: 'Hola EMC Solutions, quiero un suero para resaca. ¿Me pueden ayudar?',
      saber: 'Hola EMC Solutions, quiero saber más sobre sus servicios.',
      suero: 'Hola EMC Solutions, quiero el suero {x}. ¿Me pueden ayudar?',
      obj: 'Hola EMC Solutions, me interesa un suero para {x}. ¿Me pueden ayudar?',
      enf: 'Hola EMC Solutions, quiero atención de enfermería en casa.',
      proceso: 'Hola EMC Solutions, estoy listo para empezar. ¿Me dan información?',
      catalogo: 'Hola EMC Solutions, ayúdenme a elegir mi suero.',
      zona: 'Hola EMC Solutions, ¿atienden en mi zona?',
      duda: 'Hola EMC Solutions, tengo una duda.',
      form: 'Hola EMC Solutions, soy {name}. Me interesa {service}{iv}. Zona: {zone}. {msg}',
      hablamos: '¿Hablamos?', linea: 'Línea'
    },
    en: {
      general: 'Hello EMC Solutions, I would like information about your services.',
      hero: 'Hello EMC Solutions, I want my IV at home. Can you help me?',
      resaca: 'Hello EMC Solutions, I want a hangover IV. Can you help me?',
      saber: 'Hello EMC Solutions, I would like to know more about your services.',
      suero: "Hello EMC Solutions, I want the {x}. Can you help me?",
      obj: 'Hello EMC Solutions, I am interested in an IV for {x}. Can you help me?',
      enf: 'Hello EMC Solutions, I want nursing care at home.',
      proceso: "Hello EMC Solutions, I'm ready to start. Can you give me information?",
      catalogo: 'Hello EMC Solutions, please help me choose my IV.',
      zona: 'Hello EMC Solutions, do you cover my area?',
      duda: 'Hello EMC Solutions, I have a question.',
      form: "Hello EMC Solutions, I'm {name}. I'm interested in {service}{iv}. Area: {zone}. {msg}",
      hablamos: "Let's talk", linea: 'Line'
    }
  };
  const OBJ_EN = { 'Energía': 'Energy Boost', 'Inmunidad': 'Immunity', 'Cerebro y Memoria': 'Brain & Memory', 'Antienvejecimiento': 'Anti-Aging', 'Hidratación': 'Hydration', 'Rendimiento': 'Performance', 'Vitaminas': 'Vitamins', 'Sueño': 'Sleep' };
  const SV_EN = { 'Suero a domicilio': 'IV at home', 'Enfermería': 'Nursing', 'Cuidado de pacientes': 'Patient care', 'Otro': 'Other' };
  const TITLE = { es: document.title, en: 'Hangover IV Drips Delivered in Mexico City | EMC Solutions' };
  const metaDesc = $('meta[name="description"]');
  const DESC = { es: metaDesc ? metaDesc.content : '', en: 'Hangover IV drips and IV therapy delivered to your home or hotel 24/7 in Mexico City and the State of Mexico. Every type of IV. Message us on WhatsApp.' };
  let lang = 'es';
  const t = (k) => (lang === 'en' && I18N.en[k] !== undefined) ? I18N.en[k] : null;

  /* ---------- Hero: su entrada se anima cuando llega a la pantalla (ya no es lo primero que se ve) ---------- */
  (function heroEntry() {
    const h = $('#inicio'); if (!h) return;
    if (!('IntersectionObserver' in window)) { h.classList.add('seen'); return; }
    const o = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { h.classList.add('seen'); o.disconnect(); } }, { threshold: .2 });
    o.observe(h);
  })();

  /* ---------- Cinta: duplicado para bucle sin salto ---------- */
  $$('[data-mq]').forEach(track => {
    const base = Array.from(track.children);
    let guard = 0;
    while (track.scrollWidth < innerWidth * 1.1 && guard++ < 6) base.forEach(n => track.appendChild(n.cloneNode(true)));
    Array.from(track.children).forEach(n => track.appendChild(n.cloneNode(true)));
    $$('i.gt', track).forEach(g => g.setAttribute('aria-hidden', 'true'));
  });

  /* ---------- Guardar el español original ---------- */
  const i18nEls = $$('[data-i18n],[data-i18n-html]');
  i18nEls.forEach(el => { el._es = el.hasAttribute('data-i18n-html') ? el.innerHTML : el.textContent; });
  const attrEls = $$('[data-i18n-attr]');
  attrEls.forEach(el => {
    el._attrs = el.dataset.i18nAttr.split(';').map(p => { const [a, k] = p.split(':'); return { a, k, es: el.getAttribute(a) }; });
  });

  function wrapWords(el) {
    (function walk(node) {
      Array.from(node.childNodes).forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(tk => {
            if (!tk) return;
            if (/^\s+$/.test(tk)) frag.appendChild(document.createTextNode(' '));
            else { const s = document.createElement('span'); s.className = 'w'; s.textContent = tk; frag.appendChild(s); }
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    })(el);
  }
  const manEl = $('#manifestoTxt');
  let manWords = [];

  function applyLang() {
    root.lang = lang === 'en' ? 'en' : 'es-MX';
    i18nEls.forEach(el => {
      const tr = t(el.dataset.i18n || el.dataset.i18nHtml);
      const val = tr !== null ? tr : el._es;
      if (el.hasAttribute('data-i18n-html')) el.innerHTML = val; else el.textContent = val;
    });
    attrEls.forEach(el => el._attrs.forEach(o => { const tr = t(o.k); const v = tr !== null ? tr : o.es; if (v != null) el.setAttribute(o.a, v); }));
    if (manEl) { wrapWords(manEl); manWords = $$('.w', manEl); }
    document.title = TITLE[lang];
    if (metaDesc) metaDesc.content = DESC[lang];
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    // nombres de sueros en la lista
    $$('#labList li').forEach((li, i) => { $('span', li).textContent = lang === 'en' ? SERUMS[i].en : SERUMS[i].es; });
    buildSelects(); buildLines(); renderLab(labIdx, false); setHeroWord(heroIdx, true); setWA(); lastWordOn = -1; update();
  }
  function setLang(l) { lang = l; try { localStorage.setItem('emc-lang', l); } catch (e) { /* sin almacenamiento */ } applyLang(); }
  document.addEventListener('click', e => { const b = e.target.closest('[data-lang]'); if (b) setLang(b.dataset.lang); });

  /* ---------- WhatsApp ---------- */
  const waUrl = (n, text) => 'https://wa.me/' + n + '?text=' + encodeURIComponent(text);
  function waMessage(key, arg) {
    const m = MSG[lang];
    let x = arg || '';
    if (key === 'suero') { const s = SERUMS.find(v => v.es === arg); if (s) x = lang === 'en' ? s.en : s.es; }
    if (key === 'obj' && lang === 'en') x = OBJ_EN[arg] || arg;
    return (m[key] || m.general).replace('{x}', x);
  }
  function setWA() {
    if (!HAS_WA) return;
    const L0 = WHATSAPP_LINEAS[0];
    $$('[data-wa]').forEach(a => {
      a.href = waUrl(L0.numero, waMessage(a.dataset.wa, a.dataset.waArg));
      a.target = '_blank'; a.rel = 'noopener';
    });
    $$('[data-line]').forEach(a => {
      const L = WHATSAPP_LINEAS[+a.dataset.line]; if (!L) return;
      a.href = waUrl(L.numero, waMessage('general')); a.target = '_blank'; a.rel = 'noopener';
    });
  }
  function buildLines() {
    const html = WHATSAPP_LINEAS.map((L, i) => '<a href="' + waUrl(L.numero, waMessage('general')) + '" target="_blank" rel="noopener">' + MSG[lang].linea + ' ' + (i + 1) + ' · ' + L.etiqueta + '</a>').join('');
    $$('[data-lines]').forEach(c => { c.innerHTML = HAS_WA ? html : ''; });
    // selector de línea del formulario
    const fs = $('#lineSel');
    if (fs) {
      const cur = ($('input[name="line"]:checked', fs) || {}).value || '0';
      $$('label', fs).forEach(l => l.remove());
      WHATSAPP_LINEAS.forEach((L, i) => {
        const lb = document.createElement('label');
        lb.innerHTML = '<input type="radio" name="line" value="' + i + '"' + (String(i) === cur ? ' checked' : '') + '><span>' + MSG[lang].linea + ' ' + (i + 1) + ' · ' + L.etiqueta + '</span>';
        fs.appendChild(lb);
      });
    }
    // menú flotante
    const wm = $('#waMenu');
    if (wm) wm.innerHTML = '<p>' + MSG[lang].hablamos + '</p>' + WHATSAPP_LINEAS.map((L, i) => '<a href="' + waUrl(L.numero, waMessage('general')) + '" target="_blank" rel="noopener">' + MSG[lang].linea + ' ' + (i + 1) + ' · ' + L.etiqueta + '</a>').join('');
  }
  const waBtn = $('#waBtn'), waMenu = $('#waMenu');
  if (waBtn) {
    waBtn.addEventListener('click', () => { const open = waMenu.hidden; waMenu.hidden = !open; waBtn.setAttribute('aria-expanded', String(open)); $('#waBub').classList.remove('on'); });
    document.addEventListener('click', e => { if (!waMenu.hidden && !e.target.closest('#waf')) { waMenu.hidden = true; waBtn.setAttribute('aria-expanded', 'false'); } });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !waMenu.hidden) { waMenu.hidden = true; waBtn.setAttribute('aria-expanded', 'false'); waBtn.focus(); } });
  }

  /* ---------- Bolsa IV (SVG compartido) ---------- */
  const BAG = 'M62 64Q62 42 84 42H156Q178 42 178 64V262Q178 332 120 350Q62 332 62 262Z';
  const WAVE = 'M0 0Q30 -9 60 0T120 0T180 0T240 0T300 0T360 0T420 0T480 0V300H0Z';
  function bagSVG(p) {
    const bubs = [[88, 0], [102, 1.2], [118, 2.1], [132, .6], [146, 3], [96, 3.6], [124, 4.2]]
      .map((b, i) => '<circle class="bub" cx="' + b[0] + '" cy="' + (320 - (i % 3) * 10) + '" r="' + (2 + (i % 3)) + '" style="--d:' + b[1] + 's"/>').join('');
    return '<svg class="bag" viewBox="0 0 240 440" aria-hidden="true" focusable="false"><defs>' +
      '<clipPath id="' + p + 'c"><path d="' + BAG + '"/></clipPath>' +
      '<linearGradient id="' + p + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity=".03"/></linearGradient></defs>' +
      '<circle cx="120" cy="26" r="12" fill="none" stroke="#F6D675" stroke-width="3"/><path d="M120 38V44" stroke="#F6D675" stroke-width="3"/>' +
      '<path d="' + BAG + '" fill="url(#' + p + 'g)"/>' +
      '<g clip-path="url(#' + p + 'c)"><g transform="translate(0 168)"><g class="w1"><path class="liq" opacity=".55" d="' + WAVE + '"/></g></g>' +
      '<g transform="translate(-60 176)"><g class="w2"><path class="liq" d="' + WAVE + '"/></g></g>' + bubs + '</g>' +
      '<path d="M78 66H92V262Q92 300 78 284Z" fill="#fff" opacity=".2"/>' +
      '<path d="' + BAG + '" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.5"/>' +
      '<text x="120" y="122" text-anchor="middle" fill="#fff" fill-opacity=".9" font-size="24" font-weight="800" font-family="Sora,sans-serif" letter-spacing="4">EMC</text>' +
      '<path d="M120 350V358" stroke="#fff" stroke-opacity=".4" stroke-width="3"/>' +
      '<rect x="106" y="358" width="28" height="44" rx="12" fill="url(#' + p + 'g)" stroke="#fff" stroke-opacity=".45" stroke-width="1.5"/>' +
      '<path class="drop" d="M120 366q-4 6 0 9q4-3 0-9z"/>' +
      '<path d="M120 402V412C120 428 150 428 176 428" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/>' +
      '<path class="beads" d="M120 402V412C120 428 150 428 176 428"/>' +
      '<circle cx="190" cy="428" r="9" fill="none" stroke="#F6D675" stroke-width="2"/><circle class="pr" cx="190" cy="428" r="9"/></svg>';
  }
  $$('[data-bag]').forEach((el, i) => { el.innerHTML = bagSVG('b' + i); });

  /* ---------- Hero: palabra rotatoria + color del suero ---------- */
  const HW = [
    { es: 'energía', en: 'energy', c: '#38B6FF', s: 15 },
    { es: 'defensas', en: 'immunity', c: '#BFE3FF', s: 10 },
    { es: 'hidratación', en: 'hydration', c: '#7CC8FF', s: 0 },
    { es: 'belleza', en: 'glow', c: '#F472B6', s: 13 },
    { es: 'rendimiento', en: 'performance', c: '#FF9A1F', s: 9 },
    { es: 'descanso', en: 'rest', c: '#A78BFA', s: 7 }
  ];
  const rot = $('.rot'), stage = $('#heroStage'), bagLabel = $('#bagLabel');
  let heroIdx = 0;
  function setHeroWord(i, instant) {
    heroIdx = i;
    const w = HW[i];
    if (stage) stage.style.setProperty('--liq', w.c);
    if (bagLabel) { $('span', bagLabel).textContent = SERUMS[w.s][lang === 'en' ? 'en' : 'es']; }
    if (!rot) return;
    const cur = $('em', rot);
    const txt = lang === 'en' ? w.en : w.es;
    if (instant || reduce || !cur.animate) { cur.textContent = txt; return; }
    const nu = document.createElement('em'); nu.textContent = txt; rot.appendChild(nu);
    const o = { duration: 800, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' };
    cur.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-110%)', opacity: 0 }], o).onfinish = () => cur.remove();
    nu.animate([{ transform: 'translateY(110%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], o);
  }
  if (!reduce) setInterval(() => setHeroWord((heroIdx + 1) % HW.length), 2600);
  setHeroWord(0, true);

  /* ---------- Hero: inclinación 3D, foco de luz y botones magnéticos ---------- */
  if (fine) {
    let ptr = null, pf = 0;
    document.addEventListener('pointermove', e => {
      ptr = e; if (pf) return;
      pf = requestAnimationFrame(() => {
        pf = 0;
        const dk = ptr.target.closest && ptr.target.closest('.dark');
        if (dk) { const r = dk.getBoundingClientRect(); dk.style.setProperty('--mx', (ptr.clientX - r.left) + 'px'); dk.style.setProperty('--my', (ptr.clientY - r.top) + 'px'); }
        const tl = ptr.target.closest && ptr.target.closest('.tile-in');
        if (tl) { const r = tl.getBoundingClientRect(); tl.style.setProperty('--mx', (ptr.clientX - r.left) + 'px'); tl.style.setProperty('--my', (ptr.clientY - r.top) + 'px'); }
        if (stage) {
          const r = stage.getBoundingClientRect();
          const dx = clamp((ptr.clientX - (r.left + r.width / 2)) / (innerWidth / 2), -1, 1);
          const dy = clamp((ptr.clientY - (r.top + r.height / 2)) / (innerHeight / 2), -1, 1);
          const tilt = stage.querySelector('.bag-tilt');
          if (tilt) { tilt.style.setProperty('--ry', (dx * 10).toFixed(1) + 'deg'); tilt.style.setProperty('--rx', (-dy * 10).toFixed(1) + 'deg'); }
        }
        const mg = ptr.target.closest && ptr.target.closest('.mag');
        $$('.mag').forEach(b => { if (b !== mg) { b.style.setProperty('--tx', '0px'); b.style.setProperty('--ty', '0px'); } });
        if (mg) { const r = mg.getBoundingClientRect(); mg.style.setProperty('--tx', (clamp((ptr.clientX - r.left - r.width / 2) / (r.width / 2), -1, 1) * 8).toFixed(1) + 'px'); mg.style.setProperty('--ty', (clamp((ptr.clientY - r.top - r.height / 2) / (r.height / 2), -1, 1) * 8).toFixed(1) + 'px'); }
      });
    }, { passive: true });
  }

  /* ---------- Polvo dorado y burbujas (canvas) ---------- */
  (function dust() {
    const cv = $('#dust'); if (!cv || reduce) return;
    const ctx = cv.getContext('2d'); if (!ctx) return;
    const hero = $('#inicio');
    let W = 0, H = 0, dpr = Math.min(devicePixelRatio || 1, 2), parts = [], run = true, raf = 0;
    function size() {
      const r = hero.getBoundingClientRect(); W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = innerWidth < 768 ? 28 : 60;
      parts = Array.from({ length: n }, () => mk(true));
    }
    function mk(init) {
      return { x: Math.random() * W, y: init ? Math.random() * H : H + 10, r: 1 + Math.random() * 3, v: .15 + Math.random() * .45, ph: Math.random() * 6.28, a: .25 + Math.random() * .6, g: Math.random() < .7 };
    }
    function draw(ts) {
      ctx.clearRect(0, 0, W, H);
      parts.forEach((p, i) => {
        p.y -= p.v; p.x += Math.sin(ts / 1200 + p.ph) * .3;
        if (p.y < -10) parts[i] = mk(false);
        const tw = .6 + .4 * Math.sin(ts / 600 + p.ph);
        const gr = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        const col = p.g ? '246,214,117' : '160,215,255';
        gr.addColorStop(0, 'rgba(' + col + ',' + (p.a * tw) + ')'); gr.addColorStop(1, 'rgba(' + col + ',0)');
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, 6.283); ctx.fill();
        if (!p.g) { ctx.strokeStyle = 'rgba(190,230,255,' + (p.a * .5) + ')'; ctx.lineWidth = .8; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 1.8, 0, 6.283); ctx.stroke(); }
      });
      if (run) raf = requestAnimationFrame(draw);
    }
    size(); raf = requestAnimationFrame(draw);
    new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !run) { run = true; raf = requestAnimationFrame(draw); } else if (!v) { run = false; cancelAnimationFrame(raf); } }).observe(hero);
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(size, 200); });
  })();

  /* ---------- Laboratorio de sueros ---------- */
  const lab = $('#sueros'), labList = $('#labList'), labLis = $$('#labList li'), labVp = $('.rail-vp', lab);
  const labName = $('#labName'), labEn = $('#labEn'), labBen = $('#labBen'), labNum = $('#labNum'), labDet = $('#labDet'), labCta = $('#labCta'), labRing = $('#labRing');
  labList.style.position = 'relative';
  let labIdx = 0, labPaused = false, labInView = true;
  function renderLab(i, animate) {
    const s = SERUMS[i];
    const ben = lang === 'en' ? s.ben : s.bes;
    lab.style.setProperty('--sc', s.c);
    labName.textContent = lang === 'en' ? s.en : s.es;
    labEn.textContent = lang === 'en' ? '' : s.en; labEn.style.display = lang === 'en' ? 'none' : '';
    labBen.innerHTML = ben.map((b, k) => '<li style="--k:' + k + '">' + b + '</li>').join('');
    labNum.textContent = String(i + 1).padStart(2, '0');
    labCta.dataset.waArg = s.es;
    if (HAS_WA) labCta.href = waUrl(WHATSAPP_LINEAS[0].numero, waMessage('suero', s.es));
    labLis.forEach((li, k) => { li.classList.toggle('act', k === i); li.style.setProperty('--c', SERUMS[k].c); $('i', li).style.setProperty('--c', SERUMS[k].c); });
    if (animate && !reduce) { labDet.classList.remove('swap'); void labDet.offsetWidth; labDet.classList.add('swap'); }
    // posición del riel
    const li = labLis[i];
    if (pinMQ.matches) {
      const y = labVp.clientHeight / 2 - (li.offsetTop + li.offsetHeight / 2);
      labList.style.transform = 'translateY(' + y.toFixed(1) + 'px)';
    } else {
      labList.style.transform = '';
      const left = li.getBoundingClientRect().left - labVp.getBoundingClientRect().left + labVp.scrollLeft - labVp.clientWidth / 2 + li.offsetWidth / 2;
      if (labVp.scrollTo) labVp.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' });
    }
    if (!pinMQ.matches) labRing.style.strokeDashoffset = (100 - ((i + 1) / 18) * 100).toFixed(1);
  }
  function setLab(i, animate) { if (i === labIdx && animate !== 'force') return; labIdx = i; renderLab(i, true); }
  labLis.forEach((li, i) => $('button', li).addEventListener('click', () => {
    labPaused = true; setTimeout(() => { labPaused = false; }, 9000);
    if (pinMQ.matches) {
      const r = lab.getBoundingClientRect(), total = r.height - innerHeight;
      scrollTo({ top: scrollY + r.top + ((i + .5) / 18) * total, behavior: reduce ? 'auto' : 'smooth' });
    } else setLab(i);
  }));
  labList.addEventListener('touchstart', () => { labPaused = true; setTimeout(() => { labPaused = false; }, 9000); }, { passive: true });
  new IntersectionObserver(es => { labInView = es[0].isIntersecting; }).observe(lab);
  setInterval(() => { if (!pinMQ.matches && !labPaused && labInView && !document.hidden && !reduce) setLab((labIdx + 1) % 18); }, 4000);

  /* ---------- Formulario ---------- */
  function buildSelects() {
    const sel = $('#fSuero'); if (!sel) return;
    const cur = sel.value;
    sel.innerHTML = '<option value="">' + (t('todos') || I18N_ES_TODOS) + '</option>' + SERUMS.map(s => '<option value="' + s.es + '">' + (lang === 'en' ? s.en : s.es) + '</option>').join('');
    sel.value = cur;
  }
  const I18N_ES_TODOS = 'Todos / No estoy seguro';
  const form = $('#form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const nm = $('#fNombre'), box = nm.closest('.f');
      if (!nm.value.trim()) { box.classList.add('bad'); nm.focus(); return; }
      box.classList.remove('bad');
      if (!HAS_WA) return;
      const li = +(($('input[name="line"]:checked', form) || {}).value || 0);
      const L = WHATSAPP_LINEAS[li] || WHATSAPP_LINEAS[0];
      const svEl = $('#fServ'), suEl = $('#fSuero'), znEl = $('#fZona');
      const service = lang === 'en' ? (SV_EN[svEl.value] || svEl.value) : svEl.value;
      const sObj = SERUMS.find(s => s.es === suEl.value);
      const iv = sObj ? ' (' + (lang === 'en' ? sObj.en : sObj.es) + ')' : '';
      const zone = (lang === 'en' && znEl.value === 'Estado de México' ? 'State of Mexico' : znEl.value) + ($('#fCol').value.trim() ? ', ' + $('#fCol').value.trim() : '');
      const text = MSG[lang].form.replace('{name}', nm.value.trim()).replace('{service}', service).replace('{iv}', iv).replace('{zone}', zone).replace('{msg}', $('#fMsg').value.trim()).trim();
      const btn = $('#send'); btn.classList.add('load'); btn.disabled = true;
      setTimeout(() => {
        btn.classList.remove('load'); btn.disabled = false;
        const url = waUrl(L.numero, text);
        const w = window.open(url, '_blank', 'noopener');
        if (!w) location.href = url;
      }, 600);
    });
    $('#fNombre').addEventListener('input', e => { if (e.target.value.trim()) e.target.closest('.f').classList.remove('bad'); });
  }

  /* ---------- Menú móvil ---------- */
  const burger = $('#burger'), menu = $('#menu');
  $$('.menu-nav a').forEach((a, i) => a.style.setProperty('--i', i));
  function menuToggle(open) {
    menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', () => menuToggle(!menu.classList.contains('open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) menuToggle(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { menuToggle(false); burger.focus(); } });
  addEventListener('resize', () => { if (deskMQ.matches && menu.classList.contains('open')) menuToggle(false); });

  /* ---------- FAQ con altura animada ---------- */
  const dets = $$('.acc details');
  const EASE = 'cubic-bezier(.16,1,.3,1)';
  function openD(d) {
    const a = $('.ans', d); d.open = true;
    if (reduce || !a.animate) return;
    a.animate([{ height: '0px' }, { height: a.scrollHeight + 'px' }], { duration: 450, easing: EASE });
  }
  function closeD(d) {
    const a = $('.ans', d);
    if (reduce || !a.animate) { d.open = false; return; }
    const an = a.animate([{ height: a.offsetHeight + 'px' }, { height: '0px' }], { duration: 350, easing: EASE });
    an.onfinish = () => { d.open = false; };
  }
  dets.forEach(d => $('summary', d).addEventListener('click', e => {
    e.preventDefault();
    if (d.open) closeD(d); else { dets.forEach(o => { if (o !== d && o.open) closeD(o); }); openD(d); }
  }));

  /* ---------- Lightbox del catálogo ---------- */
  const lb = $('#lb'), lbImg = $('#lbImg'), lbOpen = $('#lbOpen');
  let lbFocus = null;
  const LB_SRC = { 18: 'assets/img/catalogo-18-sueros.jpg', 12: 'assets/img/catalogo-12-sueros.jpg' };
  if (lb && lb.showModal) {
    lbOpen.addEventListener('click', () => { lbFocus = document.activeElement; lb.showModal(); $('#lbClose').focus(); });
    $('#lbClose').addEventListener('click', () => lb.close());
    lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
    lb.addEventListener('close', () => { if (lbFocus) lbFocus.focus(); });
    $$('.lb-tabs button', lb).forEach(b => b.addEventListener('click', () => {
      lbImg.src = LB_SRC[b.dataset.t];
      $$('.lb-tabs button', lb).forEach(o => o.setAttribute('aria-pressed', String(o === b)));
    }));
  } else if (lbOpen) lbOpen.addEventListener('click', () => window.open(LB_SRC[18], '_blank', 'noopener'));
  $('#up').addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  /* ---------- Proceso: línea de sonda ---------- */
  const steps = $('#steps'), svg = $('#stepsSvg'), pBase = $('#pathBase'), pFill = $('#pathFill'), sdrop = $('#sdrop'), nodes = $$('.node', steps);
  let pLen = 0;
  function buildPath() {
    const W = steps.clientWidth, H = steps.clientHeight; if (!W || !H) return;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('width', W); svg.setAttribute('height', H);
    let d;
    if (deskMQ.matches) {
      const x = v => (v / 100 * W).toFixed(1), y = v => (v / 100 * H).toFixed(1);
      d = 'M' + x(50) + ' 0C' + x(50) + ' ' + y(8) + ',' + x(30) + ' ' + y(8) + ',' + x(30) + ' ' + y(17) +
        'C' + x(30) + ' ' + y(30) + ',' + x(70) + ' ' + y(36) + ',' + x(70) + ' ' + y(50) +
        'C' + x(70) + ' ' + y(64) + ',' + x(30) + ' ' + y(70) + ',' + x(30) + ' ' + y(83) +
        'C' + x(30) + ' ' + y(92) + ',' + x(50) + ' ' + y(94) + ',' + x(50) + ' ' + H;
    } else d = 'M23 0V' + H;
    pBase.setAttribute('d', d); pFill.setAttribute('d', d);
    pLen = pFill.getTotalLength(); pFill.style.strokeDasharray = pLen;
  }

  /* ---------- Revelado + contadores ---------- */
  const revEls = $$('[data-reveal]');
  revEls.forEach(el => { if (el.dataset.delay) el.style.setProperty('--d', (el.dataset.delay * .12) + 's'); });
  let pending = revEls.slice();
  function countUp(box) {
    $$('[data-count]', box).forEach(n => {
      const to = +n.dataset.count; if (reduce) { n.textContent = to; return; }
      const t0 = performance.now(), dur = 1600;
      (function tick(now) { const p = clamp((now - t0) / dur); n.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); })(t0);
    });
  }
  function reveal(el) {
    if (el.classList.contains('in')) return;
    el.classList.add('in');
    if (el.classList.contains('stats')) countUp(el);
  }
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' }) : null;
  revEls.forEach(el => io ? io.observe(el) : reveal(el));
  function geoReveal() {
    const vh = innerHeight;
    pending = pending.filter(el => {
      if (el.classList.contains('in')) return false;
      const r = el.getBoundingClientRect();
      if (r.top < vh * .94 && r.bottom > 0) { reveal(el); return false; }
      return true;
    });
  }

  /* ---------- Bucle de scroll (un solo rAF) ---------- */
  const hdr = $('#hdr'), ivFill = $('#ivFill'), band = $('.band');
  const progEls = $$('[data-prog]'), cat = $('#catalogo'), catPin = $('.cat-pin'), cards = $$('.ncard'), arch = $('#arch'), pil = $('#pilares'), pilT = $('.script');
  const mqAnims = [];
  let lastY = scrollY, velSm = 0, skx = 0, raf = 0, lastWordOn = -1, cardsReset = true;
  const ease = x => 1 - Math.pow(1 - x, 3);
  function sched() { if (!raf) raf = requestAnimationFrame(update); }
  function update() {
    raf = 0;
    const y = scrollY, vh = innerHeight, H = root.scrollHeight - vh;
    const sp = H > 0 ? clamp(y / H) : 0;
    root.style.setProperty('--sp', sp.toFixed(4));
    hdr.classList.toggle('s', y > 40);
    if (ivFill) ivFill.setAttribute('y', (40 - 36 * sp).toFixed(1));
    // velocidad → cinta
    const vel = y - lastY; lastY = y;
    velSm += (vel - velSm) * .14;
    if (!reduce) {
      skx = clamp(velSm * .3, -6, 6);
      band.style.setProperty('--skx', skx.toFixed(2) + 'deg');
      if (!mqAnims.length) $$('.mq-t').forEach(el => el.getAnimations().forEach(a => mqAnims.push(a)));
      mqAnims.forEach(a => { a.playbackRate = 1 + Math.min(3, Math.abs(velSm) * .12); });
    }
    // progreso genérico
    progEls.forEach(el => {
      const r = el.getBoundingClientRect(); if (r.bottom < -300 || r.top > vh + 300) return;
      el.style.setProperty('--p', clamp((vh - r.top) / (vh + r.height)).toFixed(4));
    });
    // manifiesto palabra a palabra
    if (manEl && manWords.length) {
      const r = manEl.getBoundingClientRect();
      const p2 = reduce ? 1 : clamp((vh * .85 - r.top) / (vh * .4 + r.height));
      const on = Math.round(p2 * 1.1 * manWords.length);
      if (on !== lastWordOn) { manWords.forEach((w, i) => w.classList.toggle('on', i < on)); lastWordOn = on; }
    }
    // laboratorio
    if (pinMQ.matches) {
      const r = lab.getBoundingClientRect(), total = r.height - vh;
      const p = clamp(-r.top / total);
      labRing.style.strokeDashoffset = (100 - p * 100).toFixed(1);
      if (r.top < vh && r.bottom > 0) setLab(Math.min(17, Math.floor(p * 18)));
    }
    // catálogo que se abre
    if (!reduce) {
      const r = catPin.getBoundingClientRect(), total = r.height - vh;
      const p = clamp(-r.top / total);
      cat.style.setProperty('--e', ease(clamp(p / .7)).toFixed(4));
      cat.style.setProperty('--e2', clamp((p - .55) / .3).toFixed(4));
    }
    // tarjetas de enfermería apiladas
    if (deskMQ.matches && !reduce) {
      cardsReset = false;
      cards.forEach((c, i) => {
        const nx = cards[i + 1]; if (!nx) return;
        const h = c.offsetHeight, d = nx.getBoundingClientRect().top - c.getBoundingClientRect().top;
        const p = clamp((h + 36 - d) / (h + 14));
        c.style.transform = 'scale(' + (1 - .06 * p).toFixed(4) + ')'; c.style.filter = 'brightness(' + (1 - .4 * p).toFixed(3) + ')';
      });
    } else if (!cardsReset) { cards.forEach(c => { c.style.transform = ''; c.style.filter = ''; }); cardsReset = true; }
    // cortina y parallax de la enfermera
    if (arch) {
      const r = arch.getBoundingClientRect();
      arch.style.setProperty('--cv', reduce ? 1 : clamp((vh * .95 - r.top) / (vh * .45)).toFixed(3));
      arch.style.setProperty('--cp', clamp((vh - r.top) / (vh + r.height)).toFixed(3));
    }
    // relleno dorado de la frase de pilares
    if (pilT && !reduce) { const r = pilT.getBoundingClientRect(); pilT.style.setProperty('--fill', clamp((vh * .9 - r.top) / (vh * .5 + r.height * .5)).toFixed(3)); }
    // proceso
    if (pLen) {
      const r = steps.getBoundingClientRect();
      const pp = reduce ? 1 : clamp((vh * .62 - r.top) / r.height);
      pFill.style.strokeDashoffset = (pLen * (1 - pp)).toFixed(1);
      const pt = pFill.getPointAtLength(pLen * pp);
      sdrop.style.left = pt.x + 'px'; sdrop.style.top = pt.y + 'px';
      nodes.forEach(n => { const nr = n.getBoundingClientRect(); n.classList.toggle('lit', reduce || nr.top + nr.height / 2 < vh * .66); });
    }
    geoReveal();
    if (Math.abs(velSm) > .05) raf = requestAnimationFrame(update);
  }
  addEventListener('scroll', sched, { passive: true });
  addEventListener('resize', () => { buildPath(); lastWordOn = -1; renderLab(labIdx, false); sched(); });

  /* ---------- Arranque ---------- */
  /* Idioma inicial: 1) el que el visitante eligió con ES|EN; 2) si no eligió, el de su navegador
     (español → ES, cualquier otro → EN, para que un visitante extranjero lo entienda de entrada). */
  let initial = 'es', saved = null;
  try { saved = localStorage.getItem('emc-lang'); } catch (e) { /* sin almacenamiento */ }
  if (saved === 'en' || saved === 'es') initial = saved;
  else { const nl = (navigator.languages && navigator.languages[0]) || navigator.language || 'es'; initial = /^es(-|$)/i.test(nl) ? 'es' : 'en'; }
  lang = initial;
  applyLang();
  buildPath();
  update();
  setTimeout(() => { buildPath(); geoReveal(); sched(); }, 2000);
  setTimeout(() => revEls.forEach(reveal), 6000);
  addEventListener('load', () => { buildPath(); sched(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { buildPath(); renderLab(labIdx, false); sched(); });
})();
