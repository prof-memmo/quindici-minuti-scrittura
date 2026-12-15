/**
 * Prof. Memmo — Quindici minuti di laboratorio di scrittura
 * Controller Vanilla JS: Home, Selezione Percorso, Vista Slide LIM (1 esercizio alla volta)
 * + Vista Scheda Intera, Toggle Soluzioni Docente, Stampa Singola Scheda A4 e Miniguida.
 */

(function () {
  'use strict';

  const SPOT_SVGS = {
    matita: '<svg class="spot-svg" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="11" y="12" width="38" height="48" rx="6" fill="#ffffff" stroke="#0c4a6e" stroke-width="2"/><rect x="11" y="12" width="38" height="11" rx="5" fill="#bae6fd" stroke="#0c4a6e" stroke-width="2"/><path d="M19 31H41M19 39H39M19 47H33" stroke="#334155" stroke-width="2" stroke-linecap="round"/><path d="M44 46L58 32L64 38L50 52L42 54L44 46Z" fill="#fde047" stroke="#713f12" stroke-width="2" stroke-linejoin="round"/></svg>',
    lente: '<svg class="spot-svg" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="14" width="44" height="36" rx="6" fill="#ffffff" stroke="#14532d" stroke-width="2"/><rect x="14" y="22" width="14" height="6" rx="2" fill="#bbf7d0"/><rect x="31" y="22" width="15" height="6" rx="2" fill="#fde68a"/><rect x="14" y="33" width="22" height="6" rx="2" fill="#bae6fd"/><circle cx="48" cy="44" r="13" fill="#ecfdf5" stroke="#14532d" stroke-width="2.2"/><path d="M57.5 53.5L65 61" stroke="#14532d" stroke-width="3.2" stroke-linecap="round"/></svg>',
    coppie: '<svg class="spot-svg" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="16" y="7" width="26" height="16" rx="6" fill="#e9d5ff" stroke="#581c87" stroke-width="1.8"/><rect x="36" y="14" width="24" height="15" rx="6" fill="#fef08a" stroke="#713f12" stroke-width="1.8"/><circle cx="24" cy="39" r="8" fill="#fde6c4" stroke="#1e293b" stroke-width="1.8"/><circle cx="48" cy="39" r="8" fill="#fed7aa" stroke="#1e293b" stroke-width="1.8"/><path d="M11 62C11 52 16.5 47 24 47C31.5 47 37 52 37 62Z" fill="#93c5fd" stroke="#1e3a5f" stroke-width="1.8"/><path d="M35 62C35 52 40.5 47 48 47C55.5 47 61 52 61 62Z" fill="#86efac" stroke="#14532d" stroke-width="1.8"/></svg>',
    stella: '<svg class="spot-svg" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="28" width="24" height="24" rx="5" fill="#bae6fd" stroke="#0c4a6e" stroke-width="2"/><rect x="38" y="28" width="24" height="24" rx="5" fill="#bbf7d0" stroke="#14532d" stroke-width="2"/><rect x="24" y="10" width="24" height="24" rx="5" fill="#fde68a" stroke="#713f12" stroke-width="2"/></svg>',
    penna: '<svg class="spot-svg" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="12" width="42" height="48" rx="6" fill="#ffffff" stroke="#14532d" stroke-width="2"/><path d="M18 24H44M18 33H44M18 42H38" stroke="#64748b" stroke-width="2" stroke-linecap="round"/><path d="M40 50C44 38 52 24 63 14C60 27 54 39 44 50L38 53L40 50Z" fill="#86efac" stroke="#14532d" stroke-width="2" stroke-linejoin="round"/></svg>',
    verifica: '<svg class="spot-svg" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="12" width="40" height="48" rx="6" fill="#ffffff" stroke="#0c4a6e" stroke-width="2"/><rect x="24" y="7" width="20" height="10" rx="4" fill="#fde047" stroke="#713f12" stroke-width="2"/><path d="M22 28L25 31L30 25M22 39L25 42L30 36" stroke="#16a34a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="52" cy="50" r="11" fill="#fde68a" stroke="#854d0e" stroke-width="2"/></svg>',
    trappola: '<svg class="spot-svg" style="width:34px;height:34px;" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M36 10L63 58H9L36 10Z" fill="#fed7aa" stroke="#991b1b" stroke-width="2.4" stroke-linejoin="round"/><path d="M36 28V42" stroke="#991b1b" stroke-width="3.2" stroke-linecap="round"/><circle cx="36" cy="50" r="2.4" fill="#991b1b"/></svg>'
  };

  const RAYS_LEFT = '<svg class="banner-rays" viewBox="0 0 24 24" fill="none"><path d="M20 7L10 9M20 12H8M20 17L10 15" stroke="#eab308" stroke-width="2.4" stroke-linecap="round"/></svg>';
  const RAYS_RIGHT = '<svg class="banner-rays" viewBox="0 0 24 24" fill="none"><path d="M4 7L14 9M4 12H16M4 17L14 15" stroke="#eab308" stroke-width="2.4" stroke-linecap="round"/></svg>';

  const WORD_SVGS = {
    banco: '<svg class="lettera-illus-svg" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="13" width="30" height="5" rx="2" fill="#f59e0b" stroke="#78350f" stroke-width="1.8"/><rect x="8" y="18" width="24" height="5" rx="1.5" fill="#fde68a" stroke="#78350f" stroke-width="1.5"/><path d="M9 23V34M31 23V34" stroke="#475569" stroke-width="2.4" stroke-linecap="round"/><path d="M12 10H20" stroke="#2563eb" stroke-width="2" stroke-linecap="round"/></svg>',
    tavolo: '<svg class="lettera-illus-svg" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="14" width="32" height="6" rx="2" fill="#d97706" stroke="#78350f" stroke-width="1.8"/><path d="M8 20V34M32 20V34M13 20V31M27 20V31" stroke="#78350f" stroke-width="2.2" stroke-linecap="round"/></svg>',
    lavagna: '<svg class="lettera-illus-svg" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="8" width="32" height="21" rx="3" fill="#15803d" stroke="#78350f" stroke-width="2.4"/><path d="M10 16H25M10 21H20" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/><rect x="24" y="29" width="8" height="3" rx="1" fill="#fde047" stroke="#78350f" stroke-width="1.2"/></svg>',
    astuccio: '<svg class="lettera-illus-svg" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="14" width="30" height="15" rx="6" fill="#60a5fa" stroke="#1e3a8a" stroke-width="1.8"/><path d="M7 20H33" stroke="#1e3a8a" stroke-width="1.6" stroke-dasharray="3 2"/><circle cx="31" cy="20" r="2.2" fill="#fde047" stroke="#1e3a8a" stroke-width="1.3"/></svg>'
  };

  function renderIllustrazione(val) {
    if (!val) return '';
    if (String(val).indexOf('svg:') === 0) {
      const key = String(val).slice(4);
      if (WORD_SVGS[key]) return `<div class="lettera-illus" aria-hidden="true">${WORD_SVGS[key]}</div>`;
    }
    return `<div class="lettera-illus" aria-hidden="true">${esc(val)}</div>`;
  }

  const GUIDE_STEPS = [
    {
      icon: '⏱️',
      title: 'Parte 1 · Un laboratorio quotidiano da 15 minuti',
      desc: 'Quindici minuti al giorno di riflessione sulla lingua, verbi, lessico, scrittura e oralità. È una grammatica più intensiva e costante, che affianca senza mai sostituire le normali lezioni settimanali.'
    },
    {
      icon: '📓',
      title: 'Parte 2 · Il consiglio del quaderno piccolino',
      desc: 'Ogni studente può portare quotidianamente un quaderno piccolo (formato A5) dedicato solo a questa attività. Quando proietti alla LIM, i ragazzi lavorano sul quaderno senza spreco di fotocopie.'
    },
    {
      icon: '🤝',
      title: 'Parte 3 · Cooperative learning, orale e zero abbreviazioni',
      desc: 'Esercizi brevi e mirati, analisi sempre per esteso senza abbreviazioni e spazio orale a coppie: gli studenti si confrontano, spiegano la regola al docente con esempi propri e si allenano nella produzione orale.'
    },
    {
      icon: '⚡',
      title: 'Parte 4 · La Variante «Sfida +» (due velocità)',
      desc: 'In ogni esercizio trovi un riquadro facoltativo «Sfida +»: chi finisce prima affronta un piccolo rilancio ragionato o creativo senza tempi morti, mentre tutti completano con calma il laboratorio base nei 15 minuti.'
    },
    {
      icon: '🖥️',
      title: 'Parte 5 · Slide alla LIM e stampa della singola scheda A4',
      desc: 'Alla LIM scorri 1 esercizio grande alla volta (Slide 1, 2, 3) e riveli subito anche le soluzioni della Sfida +. Con «Stampa A4» i 3 esercizi si ricompongono automaticamente in 1 singolo foglio A4.'
    }
  ];

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function tipoMeta(tipo) {
    if (tipo === 'scrittura') return { label: 'Lessico, stile e scrittura', cls: 'pill-scrittura' };
    if (tipo === 'verifica') return { label: 'Verifica di fine modulo', cls: 'pill-verifica' };
    if (tipo === 'alfabetizzazione') return { label: 'Modulo 0 · Alfabetizzazione', cls: 'pill-alfabetizzazione' };
    return { label: 'Riflessione sulla lingua', cls: 'pill-tipo' };
  }

  function coloriCard(numero, isCoppie, isVerifica) {
    if (isCoppie) return ['card-purple', 'wash-purple'];
    if (numero === 1) return ['card-blue', 'wash-blue'];
    if (numero === 2) return ['card-green', 'wash-green'];
    return isVerifica ? ['card-yellow', 'wash-yellow'] : ['card-purple', 'wash-purple'];
  }

  window.App = {
    data: null,
    percorsoId: null,
    schedaIndex: 0,
    slideIndex: 0,
    modalitaVista: 'slide', // 'slide' | 'intera'
    mostraSoluzioni: false,
    guideStep: 0,

    init: async function () {
      if (window.Auth) window.Auth.init();
      if (window.AudioEngine) window.AudioEngine.init();

      document.addEventListener('click', (e) => {
        const dd = document.getElementById('user-dropdown');
        const trig = document.getElementById('user-menu-trigger');
        if (dd && !dd.classList.contains('hidden') && !dd.contains(e.target) && trig && !trig.contains(e.target)) {
          dd.classList.add('hidden');
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          this.closeMiniguida();
          const dd = document.getElementById('user-dropdown');
          if (dd) dd.classList.add('hidden');
          return;
        }
        const schedaView = document.getElementById('view-scheda');
        if (schedaView && schedaView.classList.contains('active') && this.modalitaVista === 'slide') {
          if (e.key === 'ArrowRight') this.nextSlide();
          if (e.key === 'ArrowLeft') this.prevSlide();
        }
      });

      try {
        const mergeClasseModuli = (percorsiArr, moduliMap) => {
          if (!moduliMap) return;
          Object.keys(moduliMap).forEach((classeId) => {
            const target = percorsiArr.find((p) => p.id === classeId);
            const moduliList = moduliMap[classeId];
            if (!target || !Array.isArray(moduliList) || !moduliList.length) return;
            const merged = [];
            moduliList.forEach((mod) => {
              if (mod && Array.isArray(mod.schede)) {
                mod.schede.forEach((sc) => merged.push(JSON.parse(JSON.stringify(sc))));
              }
            });
            if (merged.length) {
              merged.sort((a, b) => (a.giorno || 0) - (b.giorno || 0));
              target.schede = merged;
            }
          });
        };

        if (window.SCHEDE_DATA && Array.isArray(window.SCHEDE_DATA.percorsi)) {
          this.data = JSON.parse(JSON.stringify(window.SCHEDE_DATA));
          if (window.MODULO_0_DATA) {
            const idx = this.data.percorsi.findIndex((p) => p.id === 'modulo-0');
            if (idx >= 0) {
              this.data.percorsi[idx] = JSON.parse(JSON.stringify(window.MODULO_0_DATA));
            } else {
              this.data.percorsi.unshift(JSON.parse(JSON.stringify(window.MODULO_0_DATA)));
            }
          }
          mergeClasseModuli(this.data.percorsi, window.CLASSE_MODULI);
        } else {
          const [baseRes, mod0Res, primaM1Res, secondaM1Res, terzaM1Res] = await Promise.all([
            fetch('data/schede.json?v=20261213_b6'),
            fetch('data/modulo-0.json?v=20261213_b6').catch(() => null),
            fetch('data/prima-media-m1.json?v=20261213_b6').catch(() => null),
            fetch('data/seconda-media-m1.json?v=20261213_b6').catch(() => null),
            fetch('data/terza-media-m1.json?v=20261213_b6').catch(() => null)
          ]);
          if (!baseRes.ok) throw new Error('HTTP ' + baseRes.status);
          this.data = await baseRes.json();

          if (mod0Res && mod0Res.ok) {
            const mod0Data = await mod0Res.json();
            const idx = this.data.percorsi.findIndex((p) => p.id === 'modulo-0');
            if (idx >= 0) {
              this.data.percorsi[idx] = mod0Data;
            } else {
              this.data.percorsi.unshift(mod0Data);
            }
          }
          const fetchedMap = {};
          if (primaM1Res && primaM1Res.ok) fetchedMap['prima-media'] = [await primaM1Res.json()];
          if (secondaM1Res && secondaM1Res.ok) fetchedMap['seconda-media'] = [await secondaM1Res.json()];
          if (terzaM1Res && terzaM1Res.ok) fetchedMap['terza-media'] = [await terzaM1Res.json()];
          mergeClasseModuli(this.data.percorsi, fetchedMap);
        }

        this.renderClassiHome();
        await this.restoreState();
      } catch (err) {
        console.error('Errore caricamento dataset schede:', err);
        const grid = document.getElementById('classi-grid');
        if (grid) {
          grid.innerHTML = '<p style="color:#b91c1c; text-align:center;">Impossibile caricare i percorsi. Apri il sito tramite server web locale o GitHub Pages.</p>';
        }
      }
    },

    saveState: function (viewId) {
      const activeView = viewId || (document.querySelector('.view.active') && document.querySelector('.view.active').id) || 'view-welcome';
      const state = {
        view: activeView,
        percorsoId: this.percorsoId,
        schedaIndex: this.schedaIndex,
        slideIndex: this.slideIndex
      };
      try {
        localStorage.setItem('pm_15min_state', JSON.stringify(state));
      } catch (e) {}
      try {
        let newHash = '#home';
        if (activeView === 'view-scheda' && this.percorsoId) {
          newHash = `#scheda/${encodeURIComponent(this.percorsoId)}/${this.schedaIndex}/${this.slideIndex}`;
        } else if (activeView === 'view-regolamento') {
          newHash = '#regolamento';
        }
        if (window.location.hash !== newHash) {
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, '', newHash);
          } else {
            window.location.hash = newHash;
          }
        }
      } catch (e) {}
    },

    verifyAccessForSchede: async function () {
      const guard = window.HubSubscriptionGuard;
      if (!guard) return true;

      if (typeof guard.checkMaintenanceStatus === 'function' && guard.checkMaintenanceStatus()) {
        return false;
      }

      let fbUser = (typeof firebase !== 'undefined' && firebase.auth) ? firebase.auth().currentUser : null;
      if (!fbUser && typeof firebase !== 'undefined' && firebase.auth) {
        await new Promise((resolve) => {
          let unsub = null;
          let timer = null;
          const done = (u) => {
            if (timer) clearTimeout(timer);
            if (unsub) unsub();
            if (u) fbUser = u;
            resolve();
          };
          try {
            unsub = firebase.auth().onAuthStateChanged((u) => done(u));
            timer = setTimeout(() => done(null), 1200);
          } catch (e) {
            resolve();
          }
        });
      }

      const email = fbUser && fbUser.email ? fbUser.email.toLowerCase() : '';
      if (email === 'prof.memmo@gmail.com') {
        guard.hideBlockOverlay();
        return true;
      }

      const authRole = (window.Auth && window.Auth.role) || 'guest';
      let isStudent = false;
      if (fbUser) {
        if (
          authRole === 'studente' ||
          (fbUser.uid && fbUser.uid.startsWith('stud_')) ||
          email.includes('@studente.profmemmo.it')
        ) {
          isStudent = true;
        } else {
          const db = window.db || window.fbDb || (typeof firebase !== 'undefined' && firebase.firestore && firebase.firestore());
          if (db) {
            try {
              const snap = await db.collection('hub_users').doc(fbUser.uid).get();
              if (snap.exists) {
                const uData = snap.data() || {};
                const uRole = String(uData.role || uData.ruolo || '').trim().toLowerCase();
                if (uRole === 'studente' || uRole === 'student') {
                  isStudent = true;
                }
              }
            } catch (e) {}
          }
        }
      } else {
        try {
          const params = new URLSearchParams(window.location.search);
          const hasStudentCode = Boolean(
            params.get('class') ||
            localStorage.getItem('hub_user_class') ||
            localStorage.getItem('pm_student_class') ||
            localStorage.getItem('fanta_active_team_code')
          );
          if (hasStudentCode || authRole === 'studente') {
            isStudent = true;
          }
        } catch (e) {}
      }

      if (isStudent) {
        const isPrev = window.location.pathname.indexOf('/preview') !== -1;
        const portalUrl = isPrev
          ? 'https://prof-memmo.github.io/prof-memmo-gestione-siti/preview/portal.html?redirect=quindici-minuti-scrittura'
          : 'https://prof-memmo.github.io/prof-memmo-gestione-siti/portal.html?redirect=quindici-minuti-scrittura';
        guard.showBlockOverlay({
          title: 'Area Riservata ai Docenti',
          text: '15 Minuti di Laboratorio è uno strumento didattico riservato esclusivamente ai Docenti del Piano Ecosistema Completo (proiezione alla LIM e stampa schede A4). Esplora le attività dedicate alla tua classe nel catalogo!',
          planLabel: fbUser ? 'Account Studente' : 'Sessione Studente / Non autenticato',
          ctaText: fbUser ? 'Vai al Catalogo Giochi' : 'Accedi come Docente',
          ctaIcon: fbUser ? 'fa-compass' : 'fa-right-to-bracket',
          ctaUrl: fbUser ? 'https://prof-memmo.github.io/games/giochi.html' : portalUrl,
          backText: 'Torna alla Home',
          onBack: () => {
            guard.hideBlockOverlay();
            this.showView('view-welcome', true);
          }
        });
        return false;
      }

      if (typeof guard.verifyAccess === 'function') {
        const isAllowed = await guard.verifyAccess({
          user: fbUser,
          role: fbUser ? authRole : 'guest',
          isPublicView: false
        });
        return Boolean(isAllowed);
      }

      return true;
    },

    restoreState: async function () {
      if (!this.data || !Array.isArray(this.data.percorsi)) return;
      let state = null;

      try {
        const h = (window.location.hash || '').replace(/^#/, '');
        if (h === 'regolamento') {
          state = { view: 'view-regolamento' };
        } else if (h.indexOf('scheda/') === 0) {
          const parts = h.split('/');
          state = {
            view: 'view-scheda',
            percorsoId: decodeURIComponent(parts[1] || ''),
            schedaIndex: parseInt(parts[2], 10) || 0,
            slideIndex: parseInt(parts[3], 10) || 0
          };
        }
      } catch (e) {}

      if (!state) {
        try {
          const raw = localStorage.getItem('pm_15min_state');
          if (raw) state = JSON.parse(raw);
        } catch (e) {}
      }

      if (!state || !state.view) return;

      if (state.view === 'view-scheda' && state.percorsoId) {
        const percorso = this.data.percorsi.find((p) => p.id === state.percorsoId);
        if (percorso && percorso.schede && percorso.schede.length) {
          const allowed = await this.verifyAccessForSchede();
          if (!allowed) {
            return;
          }
          this.percorsoId = percorso.id;
          this.schedaIndex = Math.max(0, Math.min(state.schedaIndex || 0, percorso.schede.length - 1));
          const scheda = percorso.schede[this.schedaIndex];
          const maxSlide = (scheda && scheda.esercizi ? scheda.esercizi.length : 1) - 1;
          this.slideIndex = Math.max(0, Math.min(state.slideIndex || 0, maxSlide));
          this.mostraSoluzioni = false;
          this.popolaSelettori();
          this.renderScheda();
          await this.showView('view-scheda', true);
          return;
        }
      }

      if (state.view === 'view-regolamento') {
        await this.showView('view-regolamento', true);
      }
    },

    showView: async function (viewId, skipGuard) {
      const isPublic = viewId === 'view-welcome' || viewId === 'view-regolamento';
      if (!isPublic && !skipGuard) {
        const allowed = await this.verifyAccessForSchede();
        if (!allowed) return;
      } else if (isPublic && window.HubSubscriptionGuard && !window.HubSubscriptionGuard.isMaintenanceBlocked) {
        window.HubSubscriptionGuard.hideBlockOverlay();
      }

      document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
      const target = document.getElementById(viewId);
      if (target) target.classList.add('active');

      document.querySelectorAll('.bottom-bar .tab-item[data-view]').forEach((tab) => {
        tab.classList.toggle('active', tab.getAttribute('data-view') === viewId);
      });

      this.saveState(viewId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    toggleUserDropdown: function (event) {
      if (event) event.stopPropagation();
      const dd = document.getElementById('user-dropdown');
      if (dd) dd.classList.toggle('hidden');
    },

    goToUnifiedLogin: function () {
      const isPrev = window.location.pathname.indexOf('/preview') !== -1;
      const base = isPrev
        ? 'https://prof-memmo.github.io/prof-memmo-gestione-siti/preview/portal.html'
        : 'https://prof-memmo.github.io/prof-memmo-gestione-siti/portal.html';
      window.location.href = base + '?redirect=' + encodeURIComponent(window.HUB_GAME_ID || 'quindici-minuti-scrittura');
    },

    confirmLogout: function () {
      if (window.Auth) window.Auth.logout();
      const dd = document.getElementById('user-dropdown');
      if (dd) dd.classList.add('hidden');
    },

    renderClassiHome: function () {
      const grid = document.getElementById('classi-grid');
      if (!grid || !this.data) return;

      grid.innerHTML = this.data.percorsi.map((p) => `
        <div class="classe-card" style="border-top-color: ${esc(p.colore)};" onclick="App.apriPercorso('${esc(p.id)}')">
          <div>
            <div class="classe-card-top">
              <div class="classe-icon" style="background: ${esc(p.colore)};">
                <i class="${esc(p.icona)}"></i>
              </div>
              <div>
                <h3>${esc(p.nome)}</h3>
                <div class="classe-meta">${esc(p.etichetta)}</div>
              </div>
            </div>
            <p class="classe-desc">${esc(p.descrizione)}</p>
          </div>
          <button type="button" class="classe-cta" style="background: ${esc(p.colore)};">
            <i class="fa-solid fa-folder-open"></i> Apri Percorso
          </button>
        </div>
      `).join('');
    },

    apriPercorso: async function (percorsoId) {
      const allowed = await this.verifyAccessForSchede();
      if (!allowed) return;
      this.percorsoId = percorsoId;
      this.schedaIndex = 0;
      this.slideIndex = 0;
      this.mostraSoluzioni = false;
      this.popolaSelettori();
      this.renderScheda();
      await this.showView('view-scheda', true);
    },

    popolaSelettori: function () {
      if (!this.data) return;
      const selP = document.getElementById('select-percorso');
      const selS = document.getElementById('select-scheda');
      if (selP) {
        selP.innerHTML = this.data.percorsi.map((p) =>
          `<option value="${esc(p.id)}" ${p.id === this.percorsoId ? 'selected' : ''}>${esc(p.nome)}</option>`
        ).join('');
      }
      const percorso = this.data.percorsi.find((p) => p.id === this.percorsoId);
      if (selS && percorso) {
        selS.innerHTML = percorso.schede.map((s, idx) =>
          `<option value="${idx}" ${idx === this.schedaIndex ? 'selected' : ''}>Giorno ${String(s.giorno).padStart(3, '0')} · ${esc(s.titolo)}</option>`
        ).join('');
      }
    },

    onChangePercorso: function (newId) {
      this.percorsoId = newId;
      this.schedaIndex = 0;
      this.slideIndex = 0;
      this.mostraSoluzioni = false;
      this.popolaSelettori();
      this.renderScheda();
      this.saveState('view-scheda');
    },

    onChangeScheda: function (idx) {
      this.schedaIndex = parseInt(idx, 10) || 0;
      this.slideIndex = 0;
      this.mostraSoluzioni = false;
      this.renderScheda();
      this.saveState('view-scheda');
    },

    toggleModalitaVista: function () {
      this.modalitaVista = this.modalitaVista === 'slide' ? 'intera' : 'slide';
      this.slideIndex = 0;
      this.renderScheda();
      this.saveState('view-scheda');
    },

    vaiASlide: function (idx) {
      this.slideIndex = idx;
      this.renderScheda();
      this.saveState('view-scheda');
    },

    prevSlide: function () {
      if (this.slideIndex > 0) {
        this.slideIndex--;
        this.renderScheda();
        this.saveState('view-scheda');
      }
    },

    nextSlide: function () {
      const percorso = this.data && this.data.percorsi.find((p) => p.id === this.percorsoId);
      const scheda = percorso && percorso.schede[this.schedaIndex];
      if (!scheda) return;
      if (this.slideIndex < scheda.esercizi.length - 1) {
        this.slideIndex++;
        this.renderScheda();
        this.saveState('view-scheda');
      }
    },

    toggleSoluzioni: function () {
      this.mostraSoluzioni = !this.mostraSoluzioni;
      this.renderScheda();
    },

    stampaSingolaScheda: function () {
      const percorso = this.data && this.data.percorsi.find((p) => p.id === this.percorsoId);
      const scheda = percorso && percorso.schede[this.schedaIndex];
      if (!percorso || !scheda) return;

      const htmlScheda = this.buildSchedaArticle(percorso, scheda, false, this.mostraSoluzioni);
      const titoloFile = `Quindici minuti - ${percorso.nome} - Giorno ${String(scheda.giorno).padStart(3, '0')}`;

      const printDocHtml = `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <title>${esc(titoloFile)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@500;600&family=Inter:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Julius+Sans+One&family=Outfit:wght@500;600;700;800&family=Playwrite+IT+Trad:wght@100..400&display=swap" rel="stylesheet">
  <style>
    @page { size: A4 portrait; margin: 8mm 9mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 100%;
      height: auto;
      max-height: 274mm;
      overflow: hidden;
      font-family: 'Inter', system-ui, sans-serif;
      color: #1e293b;
      background: #ffffff;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .scheda-a4 {
      width: 100%;
      height: auto;
      max-height: 274mm;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      padding: 4.5mm 6mm;
      background: #fdfbf5;
      border: 1.5px solid #e2dccb;
      border-radius: 12px;
      page-break-after: avoid;
      break-after: avoid;
    }
    .scheda-header { text-align: center; margin-bottom: 5px; flex-shrink: 0; }
    .banner-wrap { display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 4px; }
    .banner-rays { width: 15px; height: 15px; }
    .banner-brush {
      background: linear-gradient(92deg, #1e3a8a 0%, #2563eb 52%, #1d4ed8 100%);
      color: #ffffff;
      font-family: 'Julius Sans One', sans-serif;
      font-size: 11.2pt;
      letter-spacing: 0.06em;
      padding: 4px 16px;
      border-radius: 12px 16px 14px 16px;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .scheda-a4.modalita-docente .banner-brush { background: linear-gradient(92deg, #0d5e49 0%, #167a60 52%, #0e5a46 100%); }
    .scheda-a4.tipo-verifica .banner-brush { background: linear-gradient(92deg, #0f172a 0%, #1e293b 50%, #0f172a 100%); }
    .logo-mini { width: 20px; height: 20px; border-radius: 50%; background: #ffffff; overflow: hidden; display: inline-flex; align-items: center; justify-content: center; }
    .logo-mini img { width: 100%; height: 100%; object-fit: contain; }
    .meta-row { display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 5px; margin-bottom: 4px; font-family: 'Outfit', sans-serif; font-size: 7.8pt; font-weight: 700; }
    .pill { padding: 1.5px 8px; border-radius: 999px; }
    .pill-giorno { background: #fef08a; color: #713f12; font-family: 'Julius Sans One', sans-serif; }
    .pill-modulo { background: #dcfce7; color: #14532d; }
    .pill-tipo { background: #dbeafe; color: #1e3a8a; }
    .pill-scrittura { background: #f3e8ff; color: #581c87; }
    .pill-verifica { background: #fee2e2; color: #991b1b; }
    .pill-alfabetizzazione { background: #ffedd5; color: #9a3412; }
    .pill-docente { background: #0d5e49; color: #ffffff; font-family: 'Julius Sans One', sans-serif; }
    .title-wrap { display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 3px; }
    .title-line { height: 2px; width: 24px; border-radius: 999px; background: #eab308; }
    .titolo-giorno { font-family: 'Julius Sans One', sans-serif; font-size: 12.6pt; color: #0f2937; }
    .obiettivo-riga { font-size: 8.2pt; color: #475569; line-height: 1.32; }
    .fascia-dati-print { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 4px 9px; border-radius: 9px; background: #ffffff; border: 1.2px solid #d6d0be; margin-bottom: 6px; font-size: 8.1pt; color: #475569; flex-shrink: 0; }
    .campo-linea { display: inline-flex; align-items: baseline; gap: 5px; flex: 1; }
    .campo-linea.corto { flex: 0 0 100px; }
    .campo-linea .linea { flex: 1; border-bottom: 1px dotted #64748b; height: 10px; }
    .tempo-chip { padding: 1.5px 8px; border-radius: 999px; background: #fef9c3; border: 1px solid #eab308; color: #713f12; font-size: 7.3pt; font-weight: 700; }
    .scheda-cards { display: flex; flex-direction: column; gap: 6px; flex: 1; }
    .card-ex { background: #ffffff; border-radius: 10px; padding: 0 9px 6px; overflow: hidden; break-inside: avoid; }
    .card-blue { border: 1.4px solid #59a8d8; }
    .card-green { border: 1.4px solid #68aa6a; }
    .card-yellow { border: 1.4px solid #e6b83a; }
    .card-coral { border: 1.4px solid #e06d5a; }
    .card-purple { border: 1.4px solid #9677c4; }
    .card-ex-head { margin: 0 -9px 5px; padding: 3.5px 9px; display: flex; align-items: center; justify-content: space-between; gap: 6px; }
    .wash-blue { background: #dff2fd; color: #0c3547; }
    .wash-green { background: #def2d7; color: #14472c; }
    .wash-yellow { background: #fef0c2; color: #5c3d04; }
    .wash-coral { background: #fcdcd5; color: #7f1d1d; }
    .wash-purple { background: #ebe1f9; color: #3b0764; }
    .card-ex-title { font-family: 'Julius Sans One', sans-serif; font-size: 9pt; }
    .card-ex-tag { font-size: 7pt; font-weight: 700; padding: 1px 7px; border-radius: 999px; background: #ffffff; border: 1px solid #cbd5e1; }
    .card-row { display: flex; align-items: flex-start; gap: 8px; }
    .spot-svg { width: 34px; height: 34px; flex-shrink: 0; }
    .card-content { flex: 1; min-width: 0; }
    .consegna { font-size: 8.5pt; line-height: 1.38; color: #0f172a; margin-bottom: 4px; }
    .frase-stimolo { font-size: 8.9pt; font-weight: 600; background: #f4fbf5; border-left: 3px solid #16a34a; padding: 4px 8px; margin-bottom: 4px; }
    .avviso-esteso { font-size: 7.4pt; font-style: italic; color: #475569; margin-bottom: 3px; }
    .lista-item { list-style: none; display: flex; flex-direction: column; gap: 2.5px; }
    .lista-item li { font-size: 8.4pt; line-height: 1.36; }
    .lettere-grid { display: flex; flex-direction: column; gap: 3.5px; margin-top: 3px; }
    .lettera-row { display: grid; grid-template-columns: 28px 26% 20% minmax(0, 1fr); align-items: center; gap: 7px; padding: 2.5px 8px; border-radius: 7px; background: #fffbeb; border: 1px solid #fde68a; }
    .lettera-illus { width: 25px; height: 25px; border-radius: 6px; background: #ffffff; border: 1px solid #fde68a; display: flex; align-items: center; justify-content: center; font-size: 12pt; line-height: 1; }
    .lettera-illus-svg { width: 20px; height: 20px; display: block; }
    .lettera-modello { font-family: 'Outfit', sans-serif; font-size: 9.4pt; font-weight: 700; color: #1e3a8a; text-align: left; line-height: 1.2; min-width: 0; overflow-wrap: break-word; }
    .lettera-parola { font-size: 7.9pt; font-weight: 600; color: #475569; line-height: 1.2; min-width: 0; overflow-wrap: break-word; }
    .lettera-rigo { min-height: 24px; padding: 2px 7px; border-radius: 5px; border: 1px solid #cbd5e1; background: linear-gradient(to bottom, transparent 0%, transparent 28%, rgba(148,163,184,0.35) 28%, rgba(148,163,184,0.35) 31%, transparent 31%, transparent 72%, rgba(37,99,235,0.5) 72%, rgba(37,99,235,0.5) 76%, transparent 76%), #ffffff; display: flex; align-items: center; min-width: 0; font-family: 'Playwrite IT Trad', 'Dancing Script', cursive; font-style: normal; font-weight: 400; font-size: 12pt; line-height: 1.35; color: #1d4ed8; letter-spacing: 0; word-spacing: 0.35em; }
    .righe-scrittura { display: flex; flex-direction: column; margin-top: 2px; }
    .riga-scrittura { height: 6.2mm; border-bottom: 1px solid #94a3b8; }
    .box-soluzione { margin-top: 5px; padding: 5px 8px; border-radius: 7px; background: #ecfdf5; border: 1px solid #6ee7b7; }
    .box-soluzione-titolo { font-family: 'Julius Sans One', sans-serif; font-size: 7.6pt; color: #065f46; margin-bottom: 3px; }
    .box-soluzione p { font-size: 8pt; line-height: 1.34; }
    .box-sfida { margin-top: 3.5px; padding: 3px 7px; border-radius: 6px; background: #fffbeb; border: 1px solid #f59e0b; border-left: 3px solid #d97706; font-size: 7.4pt; line-height: 1.32; color: #78350f; display: flex; align-items: baseline; gap: 6px; }
    .sfida-badge { font-family: 'Julius Sans One', sans-serif; font-size: 6.9pt; font-weight: 700; color: #ffffff; background: #d97706; padding: 1px 6px; border-radius: 999px; white-space: nowrap; flex-shrink: 0; }
    .soluzione-sfida { margin-top: 3px; padding: 3px 6px; border-radius: 5px; background: #fef3c7; border-left: 2.5px solid #d97706; font-size: 7.5pt; line-height: 1.32; color: #78350f; }
    .analisi-lista { list-style: none; display: flex; flex-direction: column; gap: 2px; }
    .analisi-lista li { font-size: 7.9pt; line-height: 1.32; padding: 1.5px 6px; background: #ffffff; border-left: 2.5px solid #16a34a; }
    .nota-didattica { margin-top: 3px; padding: 3.5px 6px; border-radius: 5px; background: #fffbeb; border: 1px solid #fcd34d; font-size: 7.5pt; }
    .box-trappola { font-size: 7.9pt; line-height: 1.34; color: #450a0a; }
    .griglia-punti { width: 100%; border-collapse: collapse; font-size: 7.8pt; }
    .griglia-punti th, .griglia-punti td { border: 1px solid #e6d59c; padding: 2.5px 6px; text-align: left; }
    .griglia-punti th { background: #fef3c7; color: #78350f; }
    .scheda-footer-interno { margin-top: auto; padding-top: 4px; border-top: 1px solid #e2dccb; text-align: center; font-size: 7pt; color: #475569; flex-shrink: 0; }
  </style>
</head>
<body>${htmlScheda}</body>
</html>`;

      const oldFrame = document.getElementById('pm-print-iframe');
      if (oldFrame) oldFrame.remove();

      const iframe = document.createElement('iframe');
      iframe.id = 'pm-print-iframe';
      iframe.style.position = 'fixed';
      iframe.style.right = '0';
      iframe.style.bottom = '0';
      iframe.style.width = '0';
      iframe.style.height = '0';
      iframe.style.border = '0';
      document.body.appendChild(iframe);

      const doc = iframe.contentWindow.document;
      doc.open();
      doc.write(printDocHtml);
      doc.close();

      let printed = false;
      const triggerPrint = () => {
        if (printed) return;
        printed = true;
        try {
          iframe.contentWindow.focus();
          iframe.contentWindow.print();
        } catch (err) {
          window.print();
        }
        setTimeout(() => { if (iframe.parentNode) iframe.remove(); }, 1500);
      };

      iframe.onload = () => {
        if (doc.fonts && doc.fonts.ready) {
          doc.fonts.ready.then(() => setTimeout(triggerPrint, 120));
        } else {
          setTimeout(triggerPrint, 250);
        }
      };
      setTimeout(triggerPrint, 1100);
    },

    buildEsercizioCard: function (ex, isVerifica, mostraSol, includiRighe) {
      const isCoppie = ex.icona === 'coppie';
      const [cardCls, washCls] = coloriCard(ex.numero, isCoppie, isVerifica);
      const svg = SPOT_SVGS[ex.icona] || SPOT_SVGS.matita;
      const tag = isVerifica && ex.punti ? `${ex.punti} punti` : (ex.tag || '');
      const tagHtml = tag ? `<span class="card-ex-tag">${esc(tag)}</span>` : '';

      const bodyParts = [`<p class="consegna">${esc(ex.consegna)}</p>`];

      if (ex.frase_stimolo) {
        bodyParts.push(`<div class="frase-stimolo">${esc(ex.frase_stimolo)}</div>`);
      }
      if (ex.avviso_esteso) {
        bodyParts.push(`<p class="avviso-esteso">${esc(ex.avviso_esteso)}</p>`);
      }
      if (ex.lettere_tracciato && ex.lettere_tracciato.length) {
        const rows = ex.lettere_tracciato.map((l) => `
          <div class="lettera-row ${l.illustrazione ? 'con-illus' : ''}">
            ${renderIllustrazione(l.illustrazione)}
            <div class="lettera-modello">${esc(l.modello)}</div>
            <div class="lettera-parola">${esc(l.parola)}</div>
            <div class="lettera-rigo">${esc(l.corsivo || (l.modello + '  ' + l.modello))}</div>
          </div>
        `).join('');
        bodyParts.push(`<div class="lettere-grid">${rows}</div>`);
      }
      if (ex.elementi && ex.elementi.length) {
        const lis = ex.elementi.map((el) => `<li>${esc(el)}</li>`).join('');
        bodyParts.push(`<ul class="lista-item">${lis}</ul>`);
      }
      if (ex.sfida) {
        bodyParts.push(`
          <div class="box-sfida">
            <span class="sfida-badge"><i class="fa-solid fa-bolt"></i> Sfida +</span>
            <span class="sfida-testo">${esc(ex.sfida)}</span>
          </div>
        `);
      }

      let righeHtml = '';
      if (includiRighe && !mostraSol && ex.righe_scrittura && ex.righe_scrittura > 0) {
        righeHtml = '<div class="righe-scrittura">' + '<div class="riga-scrittura"></div>'.repeat(ex.righe_scrittura) + '</div>';
      }

      let solHtml = '';
      if (mostraSol) {
        const solParts = [];
        if (ex.soluzione_analisi && ex.soluzione_analisi.length) {
          const items = ex.soluzione_analisi.map((a) =>
            `<li><strong>${esc(a.voce)}:</strong> ${esc(a.dettaglio)}</li>`
          ).join('');
          solParts.push(`<ul class="analisi-lista">${items}</ul>`);
        }
        if (ex.soluzione && ex.soluzione.length) {
          solParts.push(ex.soluzione.map((s) => `<p>${esc(s)}</p>`).join(''));
        }
        if (ex.soluzione_sfida) {
          solParts.push(`<div class="soluzione-sfida"><strong>Soluzione Sfida +:</strong> ${esc(ex.soluzione_sfida)}</div>`);
        }
        if (ex.spiegazione) {
          solParts.push(`<div class="nota-didattica"><strong>Nota didattica:</strong> ${esc(ex.spiegazione)}</div>`);
        }
        solHtml = `
          <div class="box-soluzione">
            <div class="box-soluzione-titolo"><i class="fa-solid fa-check-double"></i> Soluzione Docente</div>
            ${solParts.join('')}
          </div>
        `;
      }

      return `
        <section class="card-ex ${cardCls}">
          <div class="card-ex-head ${washCls}">
            <h3 class="card-ex-title">Esercizio ${ex.numero} · ${esc(ex.categoria)}</h3>
            ${tagHtml}
          </div>
          <div class="card-row">
            ${svg}
            <div class="card-content">
              ${bodyParts.join('')}
              ${solHtml}
            </div>
          </div>
          ${righeHtml}
        </section>
      `;
    },

    buildSchedaArticle: function (percorso, scheda, isSlideMode, mostraSol) {
      const giornoStr = String(scheda.giorno).padStart(3, '0');
      const tm = tipoMeta(scheda.tipo);
      const isVerifica = scheda.tipo === 'verifica';
      const totaleSlide = scheda.esercizi.length;
      const idx = Math.min(this.slideIndex, totaleSlide - 1);

      const cardsHtml = [];
      if (isSlideMode) {
        const ex = scheda.esercizi[idx];
        cardsHtml.push(this.buildEsercizioCard(ex, isVerifica, mostraSol, false));

        if (idx === totaleSlide - 1 && !mostraSol && !isVerifica && scheda.dritta_studente) {
          cardsHtml.push(`
            <section class="card-ex card-coral">
              <div class="card-ex-head wash-coral">
                <h3 class="card-ex-title">Occhio alla trappola · Ricorda al volo</h3>
                <span class="card-ex-tag">Regola d'oro</span>
              </div>
              <div class="card-row">
                ${SPOT_SVGS.trappola}
                <div class="card-content"><p class="box-trappola">${esc(scheda.dritta_studente)}</p></div>
              </div>
            </section>
          `);
        }
        if (idx === totaleSlide - 1 && mostraSol && isVerifica && scheda.griglia_valutazione) {
          const rows = scheda.griglia_valutazione.map((g) =>
            `<tr><td>${esc(g.criterio)}</td><td><strong>${esc(g.punti)}</strong></td></tr>`
          ).join('');
          cardsHtml.push(`
            <section class="card-ex card-coral">
              <div class="card-ex-head wash-coral">
                <h3 class="card-ex-title">Griglia rapida di valutazione</h3>
                <span class="card-ex-tag">Totale ${scheda.punteggio_massimo || 20} punti</span>
              </div>
              <table class="griglia-punti">
                <thead><tr><th>Criterio</th><th>Punteggio</th></tr></thead>
                <tbody>${rows}</tbody>
              </table>
            </section>
          `);
        }
      } else {
        scheda.esercizi.forEach((ex) => {
          cardsHtml.push(this.buildEsercizioCard(ex, isVerifica, mostraSol, true));
        });
        if (!mostraSol && !isVerifica && scheda.dritta_studente) {
          cardsHtml.push(`
            <section class="card-ex card-coral">
              <div class="card-ex-head wash-coral">
                <h3 class="card-ex-title">Occhio alla trappola · Ricorda al volo</h3>
                <span class="card-ex-tag">Regola d'oro</span>
              </div>
              <div class="card-row">
                ${SPOT_SVGS.trappola}
                <div class="card-content"><p class="box-trappola">${esc(scheda.dritta_studente)}</p></div>
              </div>
            </section>
          `);
        }
        if (mostraSol && isVerifica && scheda.griglia_valutazione) {
          const rows = scheda.griglia_valutazione.map((g) =>
            `<tr><td>${esc(g.criterio)}</td><td><strong>${esc(g.punti)}</strong></td></tr>`
          ).join('');
          cardsHtml.push(`
            <section class="card-ex card-coral">
              <div class="card-ex-head wash-coral">
                <h3 class="card-ex-title">Griglia rapida di valutazione</h3>
                <span class="card-ex-tag">Totale ${scheda.punteggio_massimo || 20} punti</span>
              </div>
              <table class="griglia-punti">
                <thead><tr><th>Criterio</th><th>Punteggio</th></tr></thead>
                <tbody>${rows}</tbody>
              </table>
            </section>
          `);
        }
      }

      const slideNavHtml = isSlideMode ? `
        <div class="slide-nav-bar">
          <button type="button" class="btn-slide-arrow" onclick="App.prevSlide()" ${idx === 0 ? 'disabled' : ''}>
            <i class="fa-solid fa-arrow-left"></i> Indietro
          </button>
          <div class="slide-steps-group">
            ${scheda.esercizi.map((e, i) => `
              <button type="button" class="slide-step-pill ${i === idx ? 'active' : ''}" onclick="App.vaiASlide(${i})">
                Slide ${i + 1} · Es. ${e.numero}
              </button>
            `).join('')}
          </div>
          <button type="button" class="btn-slide-arrow" onclick="App.nextSlide()" ${idx === totaleSlide - 1 ? 'disabled' : ''}>
            Avanti <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      ` : '';

      const schedaClasses = [
        'scheda-a4',
        isSlideMode ? 'modalita-slide' : '',
        mostraSol ? 'modalita-docente' : '',
        isVerifica ? 'tipo-verifica' : ''
      ].filter(Boolean).join(' ');

      const puntiField = isVerifica
        ? `<div class="campo-linea corto"><span>Punti:</span><span class="linea"></span><span>/ ${scheda.punteggio_massimo || 20}</span></div>`
        : '';

      let logoBadgeUrl = 'assets/branding/quindici-minuti-scrittura-badge.png';
      try {
        logoBadgeUrl = new URL('assets/branding/quindici-minuti-scrittura-badge.png', window.location.href).href;
      } catch (e) {}

      return `
        <article class="${schedaClasses}">
          <header class="scheda-header">
            <div class="banner-wrap">
              ${RAYS_LEFT}
              <div class="banner-brush">
                <span class="logo-mini"><img src="${esc(logoBadgeUrl)}" alt="15 Minuti di Laboratorio" onerror="this.src='https://prof-memmo.github.io/prof-memmo-gestione-siti/shared/assets/branding/games/quindici-minuti-scrittura-badge.png';"></span>
                <span>Quindici minuti di laboratorio di scrittura</span>
              </div>
              ${RAYS_RIGHT}
            </div>

            ${!isSlideMode ? `
              <div class="meta-row">
                <span class="pill pill-giorno">Giorno ${giornoStr}</span>
                <span class="pill pill-modulo">${esc(percorso.nome)}</span>
                <span class="pill ${tm.cls}">${esc(scheda.titolo_modulo)}</span>
                ${mostraSol ? '<span class="pill pill-docente">Soluzioni docenti</span>' : ''}
              </div>
            ` : ''}

            <div class="title-wrap">
              <span class="title-line"></span>
              <h2 class="titolo-giorno">${esc(scheda.titolo)}</h2>
              <span class="title-line"></span>
            </div>
            <p class="obiettivo-riga"><strong>Obiettivo:</strong> ${esc(scheda.obiettivo)}</p>
          </header>

          ${!isSlideMode && !mostraSol ? `
            <div class="fascia-dati-print">
              <div class="campo-linea"><span>Nome e cognome:</span><span class="linea"></span></div>
              <div class="campo-linea corto"><span>Data:</span><span class="linea"></span></div>
              ${puntiField}
              <span class="tempo-chip">${esc(scheda.tempo || '15 minuti')}</span>
            </div>
          ` : ''}

          <div class="scheda-cards">
            ${cardsHtml.join('')}
          </div>

          ${slideNavHtml}

          <div class="scheda-footer-interno">
            <span><strong>PROF. MEMMO</strong> · Quindici minuti di laboratorio di scrittura · ${esc(percorso.nome)} · Giorno ${giornoStr} · Opera protetta Patamu (CC BY-NC-ND 4.0)</span>
          </div>
        </article>
      `;
    },

    renderScheda: function () {
      const container = document.getElementById('scheda-container');
      const printBox = document.getElementById('scheda-print-a4');
      const btnSol = document.getElementById('btn-toggle-soluzioni');
      if (!container || !this.data) return;

      const percorso = this.data.percorsi.find((p) => p.id === this.percorsoId);
      if (!percorso || !percorso.schede[this.schedaIndex]) return;
      const scheda = percorso.schede[this.schedaIndex];

      if (btnSol) {
        btnSol.classList.toggle('attivo', this.mostraSoluzioni);
        btnSol.innerHTML = this.mostraSoluzioni
          ? '<i class="fa-solid fa-eye-slash"></i> Nascondi Soluzioni'
          : '<i class="fa-solid fa-eye"></i> Soluzioni';
      }

      container.innerHTML = this.buildSchedaArticle(percorso, scheda, true, this.mostraSoluzioni);
      if (printBox) {
        printBox.innerHTML = this.buildSchedaArticle(percorso, scheda, false, this.mostraSoluzioni);
      }
    },

    openMiniguida: function () {
      this.guideStep = 0;
      this.renderGuideStep();
      const m = document.getElementById('miniguida-modal');
      if (m) m.classList.remove('hidden');
    },

    closeMiniguida: function () {
      const m = document.getElementById('miniguida-modal');
      if (m) m.classList.add('hidden');
    },

    prevGuideStep: function () {
      if (this.guideStep > 0) {
        this.guideStep--;
        this.renderGuideStep();
      }
    },

    nextGuideStep: function () {
      if (this.guideStep < GUIDE_STEPS.length - 1) {
        this.guideStep++;
        this.renderGuideStep();
      } else {
        this.closeMiniguida();
      }
    },

    renderGuideStep: function () {
      const s = GUIDE_STEPS[this.guideStep];
      const set = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
      set('guide-step-icon', s.icon);
      set('guide-step-title', s.title);
      set('guide-step-desc', s.desc);
      set('guide-step-num', `Parte ${this.guideStep + 1} di ${GUIDE_STEPS.length}`);

      const prevBtn = document.getElementById('guide-prev-btn');
      const nextBtn = document.getElementById('guide-next-btn');
      if (prevBtn) prevBtn.style.visibility = this.guideStep === 0 ? 'hidden' : 'visible';
      if (nextBtn) nextBtn.textContent = this.guideStep === GUIDE_STEPS.length - 1 ? 'Inizia!' : 'Avanti ➔';
    }
  };

  document.addEventListener('DOMContentLoaded', () => window.App.init());
})();
