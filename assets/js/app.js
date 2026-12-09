/**
 * Moteur du portfolio : lit window.PORTFOLIO (data/content.js) et construit la page.
 * Aucune dépendance, aucun build.
 *
 * - Contenu      → data/content.js uniquement
 * - Nouveau type de section → une entrée dans SECTION_RENDERERS
 * - Routes       → #/projets/<id> affiche l'étude de cas du projet (aucun conflit avec les sites Pages existants)
 */
(() => {
  'use strict';

  const DATA = window.PORTFOLIO;
  if (!DATA) {
    // content.js absent : on laisse le message de secours de index.html s'afficher.
    return;
  }

  const LANGS = ['fr', 'en'];
  const STORAGE = { persona: 'lem9700.persona', lang: 'lem9700.lang' };
  const TRACE_STEP_MS = 520;
  const CASE_ROUTE = /^#\/projets\/([\w-]+)$/;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (sel, root = document) => root.querySelector(sel);

  /* ------------------------------------------------------------------ */
  /* État                                                                */
  /* ------------------------------------------------------------------ */

  const state = {
    lang: initialLang(),
    /** @type {string|null} clé du profil choisi, null = profil par défaut */
    persona: null,
    activeTraceId: null
  };

  /* ------------------------------------------------------------------ */
  /* Utilitaires                                                         */
  /* ------------------------------------------------------------------ */

  /**
   * Lit le stockage local sans jamais lever d'erreur.
   * @param {string} key
   * @returns {string|null}
   */
  function safeGet(key) {
    try { return window.localStorage.getItem(key); } catch { return null; }
  }

  /**
   * Écrit dans le stockage local, en ignorant les contextes où il est indisponible.
   * @param {string} key
   * @param {string} value
   */
  function safeSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch { /* sans conséquence */ }
  }

  /**
   * Langue initiale : choix mémorisé, sinon langue du navigateur, sinon français.
   * @returns {'fr'|'en'}
   */
  function initialLang() {
    const saved = safeGet(STORAGE.lang);
    if (LANGS.includes(saved)) return saved;
    return (navigator.language || '').toLowerCase().startsWith('fr') ? 'fr' : 'en';
  }

  /**
   * Traduit une valeur de contenu : chaîne simple ou objet { fr, en }.
   * @param {string|{fr?: string, en?: string}|undefined|null} value
   * @returns {string}
   */
  function t(value) {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    return value[state.lang] ?? value.fr ?? '';
  }

  /**
   * Texte d'interface dans la langue courante.
   * @param {string} key
   * @returns {any}
   */
  function ui(key) {
    return DATA.ui[state.lang]?.[key] ?? DATA.ui.fr[key];
  }

  /**
   * Échappe une valeur avant insertion dans le HTML.
   * @param {unknown} value
   * @returns {string}
   */
  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /** Traduit puis échappe. */
  const te = (value) => esc(t(value));

  /**
   * N'autorise que les liens http(s) et les ancres internes.
   * @param {string} url
   * @returns {string}
   */
  function safeUrl(url) {
    return /^(https?:\/\/|#)/i.test(url || '') ? url : '#';
  }

  /**
   * Renvoie le profil demandé, ou le profil par défaut.
   * @param {string|null} key
   */
  function getPersona(key) {
    return (key && DATA.personas[key]) || DATA.defaultPersona;
  }

  const projectById = (id) => (DATA.projects || []).find((p) => p.id === id);
  const traceable = () => (DATA.projects || []).filter((p) => p.trace?.steps?.length);

  /* ------------------------------------------------------------------ */
  /* Composants                                                          */
  /* ------------------------------------------------------------------ */

  /**
   * Étapes d'une trace en HTML.
   * @param {object} project
   * @returns {string}
   */
  function traceStepsHtml(project) {
    return project.trace.steps.map((s) =>
      `<li class="${s.human ? 'is-human' : ''}"><span class="dot"></span><span class="k">${esc(s.k)}</span><span class="v">${te(s.v)}</span></li>`
    ).join('');
  }

  const traceTimers = new WeakMap();

  /**
   * Anime les étapes d'une liste de trace une à une.
   * @param {HTMLElement} list
   */
  function playTrace(list) {
    clearInterval(traceTimers.get(list));
    const items = [...list.children];
    if (reduceMotion) { items.forEach((li) => li.classList.add('is-done')); return; }
    let i = 0;
    const tick = () => {
      if (i > 0) items[i - 1].classList.replace('is-run', 'is-done');
      if (i < items.length) { items[i].classList.add('is-run'); i += 1; } else clearInterval(traceTimers.get(list));
    };
    tick();
    traceTimers.set(list, setInterval(tick, TRACE_STEP_MS));
  }

  /* ------------------------------------------------------------------ */
  /* Sections de l'accueil : une fonction par type, null si vide         */
  /* ------------------------------------------------------------------ */

  /** @type {Record<string, () => string|null>} */
  const SECTION_RENDERERS = {
    projets: () => {
      if (!DATA.projects?.length) return null;
      return `<div class="projects" id="projectList">${DATA.projects.map((p) => `
        <article class="project" id="p-${esc(p.id)}">
          <div class="project-id">
            <h3>${esc(p.name)}</h3>
            <p>${te(p.kind)}</p>
            <span class="state${p.live ? ' live' : ''}">${te(p.state)}</span>
          </div>
          <div>
            <div class="tags">${(p.tags || []).map((tag) => `<span>${te(tag)}</span>`).join('')}</div>
            <ul>${(p.points || []).map((x) => `<li>${te(x)}</li>`).join('')}</ul>
            <div class="project-actions">
              ${p.caseStudy ? `<a href="#/projets/${esc(p.id)}">${esc(ui('seeCase'))}</a>` : ''}
              ${p.trace ? `<button type="button" data-trace="${esc(p.id)}">${esc(ui('seeTrace'))}</button>` : ''}
              ${p.url ? `<a href="${esc(safeUrl(p.url))}" target="_blank" rel="noopener">${p.urlLabel ? te(p.urlLabel) : esc(ui('seeLive'))}</a>` : ''}
              ${p.repo ? `<a href="${esc(safeUrl(p.repo))}">${esc(ui('code'))}</a>` : `<span>${esc(ui('privateCode'))}</span>`}
            </div>
          </div>
        </article>`).join('')}</div>`;
    },

    domaines: () => {
      if (!DATA.domains?.length) return null;
      return `<div class="domains">${DATA.domains.map((d) => `
        <div class="domain"><h3>${te(d.title)}</h3><p>${te(d.text)}</p></div>`).join('')}</div>`;
    },

    methode: () => {
      const steps = DATA.method?.steps;
      if (!steps?.length) return null;
      return `<ol class="method">${steps.map((s) => `
          <li class="${s.human ? 'human' : ''}"><strong>${te(s.title)}</strong><span>${te(s.text)}</span></li>`).join('')}
        </ol>${DATA.method.note ? `<p class="method-note">${te(DATA.method.note)}</p>` : ''}`;
    },

    parcours: () => {
      if (!DATA.timeline?.length) return null;
      return `<ol class="timeline">${DATA.timeline.map((x) => `
        <li>
          <span class="period">${te(x.period)}</span>
          <h3>${te(x.title)}</h3>
          ${x.place ? `<span class="place">${te(x.place)}</span>` : ''}
          ${x.text ? `<p>${te(x.text)}</p>` : ''}
        </li>`).join('')}</ol>`;
    },

    stack: () => {
      const hasStack = DATA.stack?.length;
      const hasCerts = DATA.certifications?.length;
      if (!hasStack && !hasCerts) return null;
      const stack = hasStack ? `<div class="stack">${DATA.stack.map((g) => `
        <div><h3>${te(g.group)}</h3><ul>${g.items.map((i) => `<li>${te(i.name)}${i.note ? ` <small>${te(i.note)}</small>` : ''}</li>`).join('')}</ul></div>`).join('')}</div>` : '';
      const certs = hasCerts ? `<ul class="certs">${DATA.certifications.map((c) => `
        <li><strong>${certTitle(c)}</strong>${c.issuer || c.year ? ` <span class="issuer">${esc([t(c.issuer), c.year].filter(Boolean).join(', '))}</span>` : ''}</li>`).join('')}</ul>` : '';
      return stack + certs;
    }
  };

  /**
   * Titre d'une certification, lié à sa page de vérification quand `url` est fourni.
   * Seules les URL https sont acceptées : le contenu reste éditable sans risque d'injection de lien.
   * @param {{title: string|object, url?: string}} c Entrée de `certifications`.
   * @returns {string} HTML échappé.
   */
  function certTitle(c) {
    const title = te(c.title);
    if (!c.url || !/^https:\/\//.test(c.url)) return title;
    return `<a href="${esc(c.url)}" target="_blank" rel="noopener">${title}</a>`;
  }

  /** Sections effectivement rendues (clé → élément). */
  const renderedSections = new Map();

  /** Construit les sections non vides et la navigation. */
  function renderSections() {
    const wrap = $('#sections');
    wrap.innerHTML = '';
    renderedSections.clear();
    const navLinks = [];
    Object.entries(DATA.sections).forEach(([key, meta]) => {
      const body = SECTION_RENDERERS[key]?.();
      if (!body) return;
      const sec = document.createElement('section');
      sec.id = key;
      sec.innerHTML = `
        <div class="sec-head">
          <h2>${te(meta.title)}</h2>
          ${meta.lead ? `<p>${te(meta.lead)}</p>` : ''}
        </div>${body}`;
      wrap.appendChild(sec);
      renderedSections.set(key, sec);
      navLinks.push(`<a href="#${esc(key)}">${te(meta.nav || meta.title)}</a>`);
    });
    if (DATA.contact) navLinks.push(`<a href="#contact">${esc(ui('contact'))}</a>`);
    $('#nav').innerHTML = navLinks.join('');
  }

  /** Construit tout ce qui ne dépend pas des sections : chrome, hero, contact, onboarding, loader. */
  function renderChrome() {
    const id = DATA.identity;
    document.documentElement.lang = state.lang;
    $('#brand').textContent = `${id.firstName} ${id.lastName}`;
    $('#heroName').innerHTML = `${esc(id.firstName)} <span class="last">${esc(id.lastName)}</span>`;
    $('#heroRole').textContent = t(id.role);

    const avatar = $('#avatar');
    if (id.photo && !avatar.dataset.failed) {
      // Photo indisponible (réseau, URL cassée) : on la masque plutôt que d'afficher un cadre vide.
      avatar.onerror = () => { avatar.dataset.failed = '1'; avatar.hidden = true; };
      avatar.alt = t(id.photoAlt);
      if (avatar.getAttribute('src') !== id.photo) avatar.src = id.photo;
      avatar.hidden = false;
    }

    $('#heroLinks').innerHTML = [
      DATA.projects?.length ? `<a class="btn btn-primary" href="#projets">${esc(ui('seeProjects'))}</a>` : '',
      ...id.links.map((l) => `<a class="btn btn-ghost" href="${esc(safeUrl(l.url))}">${te(l.label)}</a>`)
    ].join('');

    const c = DATA.contact;
    $('#contact').hidden = !c;
    if (c) {
      $('#contact').innerHTML = `
        <div><h2>${te(c.title)}</h2><p>${te(c.text)}</p></div>
        <div class="contact-links">${c.links.map((l) => `<a href="${esc(safeUrl(l.url))}">${te(l.label)}</a>`).join('')}</div>`;
    }
    $('#footer').textContent = t(DATA.footer);

    $('#onboardTitle').textContent = ui('onboardTitle');
    $('#onboardText').textContent = ui('onboardText');
    $('#onboardSkip').textContent = ui('onboardSkip');
    $('#choices').innerHTML = Object.entries(DATA.personas).map(([key, p]) => `
      <button class="choice" type="button" data-persona="${esc(key)}">
        <div><strong>${te(p.choice)}</strong><span>${te(p.hint)}</span></div>
      </button>`).join('');

    $('#traceReplay').textContent = ui('replay');
    $('#langBtn').textContent = ui('langSwitch');
    $('#langBtn').setAttribute('aria-label', ui('langLabel'));

    const log = $('#loaderLog');
    if (log) log.innerHTML = ui('loader').map(([s, w]) => `<li><span class="step">${esc(s)}</span><span class="what">${esc(w)}</span><span class="st">ok</span></li>`).join('');
    const skip = $('#loaderSkip');
    if (skip) skip.textContent = ui('skip');
  }

  /* ------------------------------------------------------------------ */
  /* Trace du hero                                                       */
  /* ------------------------------------------------------------------ */

  /** Construit les onglets de la trace du hero. */
  function renderTraceTabs() {
    const items = traceable();
    $('#trace').hidden = !items.length;
    $('#traceTabs').innerHTML = items.map((p) =>
      `<button class="trace-tab" role="tab" type="button" id="tab-${esc(p.id)}" aria-controls="tracePanel" aria-selected="false" data-id="${esc(p.id)}">${esc(p.name)}</button>`
    ).join('');
  }

  /**
   * Affiche et rejoue la trace d'un projet dans le hero.
   * @param {string} id
   */
  function showTrace(id) {
    const items = traceable();
    const p = items.find((x) => x.id === id) || items[0];
    if (!p) return;
    state.activeTraceId = p.id;
    document.querySelectorAll('.trace-tab').forEach((tab) => {
      const on = tab.dataset.id === p.id;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
    });
    $('#tracePanel').setAttribute('aria-labelledby', `tab-${p.id}`);
    $('#traceTitle').textContent = `${t(p.trace.title)} · ${ui('traceSuffix')}`;
    $('#traceFoot').textContent = t(p.trace.foot);
    const list = $('#traceList');
    list.innerHTML = traceStepsHtml(p);
    playTrace(list);
  }

  /* ------------------------------------------------------------------ */
  /* Étude de cas                                                        */
  /* ------------------------------------------------------------------ */

  /**
   * Construit la page d'étude de cas d'un projet.
   * @param {object} p
   * @returns {string}
   */
  function caseHtml(p) {
    const cs = p.caseStudy;
    const block = (title, inner) => `<div class="case-block"><h2>${esc(title)}</h2><div>${inner}</div></div>`;
    const list = (arr) => `<ul>${arr.map((x) => `<li>${te(x)}</li>`).join('')}</ul>`;
    return `
      <a class="case-back" href="#projets">${esc(ui('back'))}</a>
      <header class="case-head">
        <div>
          <h1>${esc(p.name)}</h1>
          <p>${te(p.kind)}</p>
          <div class="tags">${(p.tags || []).map((tag) => `<span>${te(tag)}</span>`).join('')}</div>
        </div>
        <div class="case-links">
          ${p.repo ? `<a href="${esc(safeUrl(p.repo))}">${esc(ui('code'))}</a>` : `<span>${esc(ui('privateCode'))}</span>`}
        </div>
      </header>
      ${cs.status ? block(ui('caseStatus'), `<p class="case-status">${te(cs.status)}</p>`) : ''}
      ${cs.context ? block(ui('caseContext'), `<p>${te(cs.context)}</p>`) : ''}
      ${cs.approach?.length ? block(ui('caseApproach'), list(cs.approach)) : ''}
      ${cs.decisions?.length ? block(ui('caseDecisions'), cs.decisions.map((d) => `
        <div class="decision">
          <h3>${te(d.title)}</h3>
          <dl>
            <dt>${esc(ui('caseChoice'))}</dt><dd>${te(d.choice)}</dd>
            <dt>${esc(ui('caseWhy'))}</dt><dd>${te(d.why)}</dd>
            <dt>${esc(ui('caseTradeoff'))}</dt><dd class="cost">${te(d.tradeoff)}</dd>
          </dl>
        </div>`).join('')) : ''}
      ${p.trace ? block(ui('caseTrace'), `
        <div class="case-trace"><div class="trace"><div class="trace-body">
          <div class="trace-meta"><span>${te(p.trace.title)} · ${esc(ui('traceSuffix'))}</span>
            <button class="trace-replay" type="button" data-case-replay>${esc(ui('replay'))}</button></div>
          <ol class="trace-list" id="caseTraceList">${traceStepsHtml(p)}</ol>
          <p class="trace-foot">${te(p.trace.foot)}</p>
        </div></div></div>`) : ''}
      ${cs.limits?.length ? block(ui('caseLimits'), list(cs.limits)) : ''}`;
  }

  /* ------------------------------------------------------------------ */
  /* Routage                                                             */
  /* ------------------------------------------------------------------ */

  /**
   * Affiche l'accueil ou une étude de cas selon le hash.
   * @param {{scroll?: boolean}} [opts]
   */
  function route(opts = { scroll: true }) {
    const match = location.hash.match(CASE_ROUTE);
    const project = match ? projectById(match[1]) : null;
    const view = $('#caseView');

    if (project?.caseStudy) {
      $('#home').hidden = true;
      view.hidden = false;
      view.innerHTML = caseHtml(project);
      document.title = `${project.name} · ${DATA.identity.firstName} ${DATA.identity.lastName}`;
      if (opts.scroll) window.scrollTo(0, 0);
      const list = $('#caseTraceList');
      if (list) playTrace(list);
      return;
    }

    view.hidden = true;
    view.innerHTML = '';
    $('#home').hidden = false;
    document.title = `${DATA.identity.firstName} ${DATA.identity.lastName}, AI Engineer`;
    const anchor = location.hash.length > 1 && !location.hash.startsWith('#/') ? document.getElementById(location.hash.slice(1)) : null;
    if (anchor && opts.scroll) anchor.scrollIntoView({ behavior: 'auto' });
  }

  /* ------------------------------------------------------------------ */
  /* Profil visiteur                                                     */
  /* ------------------------------------------------------------------ */

  /**
   * Applique un profil : intro, ordre des sections, projet mis en avant.
   * @param {string|null} key
   * @param {{replay?: boolean}} [opts]
   */
  function applyPersona(key, opts = {}) {
    state.persona = key;
    const persona = getPersona(key);
    $('#heroIntro').textContent = t(persona.intro);
    $('#personaBtn').textContent = t(persona.label);

    const wrap = $('#sections');
    new Set([...persona.order, ...renderedSections.keys()]).forEach((k) => {
      const sec = renderedSections.get(k);
      if (sec) wrap.appendChild(sec);
    });
    document.querySelectorAll('.project').forEach((el) => el.classList.toggle('is-focus', el.id === `p-${persona.focus}`));
    const focused = document.getElementById(`p-${persona.focus}`);
    if (focused) $('#projectList').prepend(focused);
    if (opts.replay !== false) showTrace(persona.focus);
  }

  let lastFocus = null;

  function openOnboard() {
    lastFocus = document.activeElement;
    $('#onboard').hidden = false;
    $('#onboard .choice')?.focus();
  }

  function closeOnboard() {
    $('#onboard').hidden = true;
    lastFocus?.focus?.();
  }

  /* ------------------------------------------------------------------ */
  /* Rendu complet et changement de langue                               */
  /* ------------------------------------------------------------------ */

  /** Rend toute la page dans la langue courante, en conservant profil, route et trace active. */
  function renderAll() {
    renderChrome();
    renderSections();
    renderTraceTabs();
    applyPersona(state.persona, { replay: false });
    showTrace(state.activeTraceId || getPersona(state.persona).focus);
    route({ scroll: false });
  }

  /** Bascule FR/EN. */
  function toggleLang() {
    state.lang = state.lang === 'fr' ? 'en' : 'fr';
    safeSet(STORAGE.lang, state.lang);
    renderAll();
  }

  /* ------------------------------------------------------------------ */
  /* Événements (délégués, branchés une seule fois)                      */
  /* ------------------------------------------------------------------ */

  function bindEvents() {
    document.addEventListener('click', (e) => {
      const traceBtn = e.target.closest('[data-trace]');
      if (traceBtn) {
        showTrace(traceBtn.dataset.trace);
        $('#trace').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        return;
      }
      if (e.target.closest('[data-case-replay]')) { const l = $('#caseTraceList'); if (l) playTrace(l); return; }
      const tab = e.target.closest('.trace-tab');
      if (tab) { showTrace(tab.dataset.id); return; }
      if (e.target.closest('#traceReplay')) { showTrace(state.activeTraceId); return; }
      if (e.target.closest('#langBtn')) { toggleLang(); return; }
      if (e.target.closest('#personaBtn')) { openOnboard(); return; }

      const dialog = $('#onboard');
      if (!dialog.hidden) {
        const choice = e.target.closest('[data-persona]');
        if (choice) {
          const key = choice.dataset.persona === 'default' ? null : choice.dataset.persona;
          safeSet(STORAGE.persona, key ?? 'default');
          applyPersona(key);
          closeOnboard();
          if (location.hash.match(CASE_ROUTE)) location.hash = '#top';
        } else if (e.target === dialog) {
          closeOnboard();
        }
      }
    });

    $('#traceTabs').addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const items = traceable();
      const i = items.findIndex((p) => p.id === state.activeTraceId);
      const next = items[(i + (e.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length];
      showTrace(next.id);
      document.getElementById(`tab-${next.id}`).focus();
    });

    document.addEventListener('keydown', (e) => {
      const dialog = $('#onboard');
      if (dialog.hidden) return;
      if (e.key === 'Escape') closeOnboard();
      if (e.key === 'Tab') {
        const f = [...dialog.querySelectorAll('button')];
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    window.addEventListener('hashchange', () => route());
  }

  /* ------------------------------------------------------------------ */
  /* Loader                                                              */
  /* ------------------------------------------------------------------ */

  /**
   * Joue la trace d'ouverture (≈1,5 s), passable, puis appelle done.
   * @param {() => void} done
   */
  function runLoader(done) {
    const loader = $('#loader');
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      document.removeEventListener('keydown', finish);
      loader.classList.add('is-done');
      setTimeout(() => { loader.remove(); done(); }, reduceMotion ? 0 : 450);
    };
    $('#loaderSkip').addEventListener('click', finish);
    document.addEventListener('keydown', finish);
    if (reduceMotion) { finish(); return; }
    const lines = [...$('#loaderLog').children];
    lines.forEach((li, i) => setTimeout(() => li.classList.add('is-in'), 120 + i * 260));
    setTimeout(finish, 120 + lines.length * 260 + 420);
  }

  /* ------------------------------------------------------------------ */
  /* Démarrage                                                           */
  /* ------------------------------------------------------------------ */

  const saved = safeGet(STORAGE.persona);
  state.persona = saved && saved !== 'default' && DATA.personas[saved] ? saved : null;
  bindEvents();
  renderAll();
  // Retiré seulement après un rendu réussi : en cas d'erreur, le message de secours s'affiche.
  document.getElementById('bootFallback')?.remove();

  // Un lien direct vers une étude de cas n'impose ni loader ni onboarding.
  const deepLink = CASE_ROUTE.test(location.hash);
  if (deepLink) { $('#loader').remove(); return; }

  runLoader(() => {
    if (!saved) openOnboard();
    showTrace(getPersona(state.persona).focus);
  });
})();
