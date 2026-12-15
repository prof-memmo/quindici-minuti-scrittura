/**
 * Prof. Memmo — Session & Ecosystem SSO Manager
 * Quindici minuti di laboratorio di scrittura
 */

window.Auth = {
  user: null,
  role: 'guest',
  plan: 'base',
  name: 'Ospite',
  avatar: 'https://prof-memmo.github.io/prof-memmo-gestione-siti/shared/assets/avatars/6.png',

  getSafeAvatarUrl: function (avatar) {
    const defaultAvatar = 'https://prof-memmo.github.io/prof-memmo-gestione-siti/shared/assets/avatars/6.png';
    if (!avatar) return defaultAvatar;
    const aStr = String(avatar).trim();
    if (!aStr || aStr === 'null' || aStr === 'undefined' || aStr === 'default') return defaultAvatar;
    if (aStr === '1' || aStr.includes('/1.png')) return defaultAvatar;
    if (aStr.startsWith('http://') || aStr.startsWith('https://') || aStr.startsWith('data:')) return aStr;
    if (/^\d+$/.test(aStr)) {
      const num = parseInt(aStr, 10);
      if (num < 6 || num > 15) return defaultAvatar;
      return `https://prof-memmo.github.io/prof-memmo-gestione-siti/shared/assets/avatars/${num}.png`;
    }
    if (aStr.startsWith('assets/avatars/')) return `https://prof-memmo.github.io/prof-memmo-gestione-siti/shared/${aStr}`;
    if (aStr.startsWith('shared/')) return `https://prof-memmo.github.io/prof-memmo-gestione-siti/${aStr}`;
    return defaultAvatar;
  },

  init: async function () {
    const candidateKeys = ['pm_15min_user', 'hub_user', 'pm_oratore_user', 'fanta_user', 'corte_user'];
    for (const key of candidateKeys) {
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      try {
        const parsed = JSON.parse(raw);
        if (parsed && (parsed.name || parsed.email)) {
          this.user = parsed;
          this.role = parsed.role || 'docente';
          this.plan = parsed.plan || 'base';
          this.name = parsed.name || (parsed.email ? parsed.email.split('@')[0] : 'Ospite');
          this.avatar = this.getSafeAvatarUrl(parsed.avatar);
          break;
        }
      } catch (e) {}
    }

    if (window.fbAuth) {
      window.fbAuth.onAuthStateChanged(async (fbUser) => {
        if (fbUser) {
          await this.handleFirebaseUser(fbUser);
        } else if (!this.user) {
          this.role = 'guest';
          this.plan = 'base';
          this.name = 'Ospite';
          this.avatar = this.getSafeAvatarUrl('');
          this.updateUI();
        }
      });
    } else {
      this.updateUI();
    }
  },

  handleFirebaseUser: async function (fbUser) {
    const email = fbUser.email ? fbUser.email.toLowerCase() : '';
    const isSuperAdmin = email === 'prof.memmo@gmail.com';
    this.user = fbUser;
    this.name = isSuperAdmin ? 'Prof. Memmo' : (fbUser.displayName || email.split('@')[0]);

    try {
      if (window.fbDb) {
        const doc = await window.fbDb.collection('hub_users').doc(fbUser.uid).get();
        if (doc.exists) {
          const data = doc.data() || {};
          const rawRole = String(data.role || data.ruolo || '').trim().toLowerCase();
          const rawPlan = String(data.subscription || data.abbonamento || data.plan || '').trim().toLowerCase();
          if (rawRole === 'admin' || rawRole === 'superadmin' || isSuperAdmin) {
            this.role = 'admin';
            this.plan = 'docente_ecosistema';
          } else if (rawRole === 'studente' || rawRole === 'student' || (fbUser.uid && fbUser.uid.startsWith('stud_')) || email.includes('@studente.profmemmo.it')) {
            this.role = 'studente';
            this.plan = 'studente';
          } else if (rawRole === 'viandante' || rawPlan.includes('viandante')) {
            this.role = 'viandante';
            this.plan = rawPlan || 'viandante';
          } else {
            this.role = rawRole || 'docente';
            this.plan = rawPlan || 'base';
          }
          if (data.anagrafica && data.anagrafica.nome) this.name = data.anagrafica.nome;
          const rawAvatar = data.avatar || (data.anagrafica && data.anagrafica.avatar) || fbUser.photoURL || '';
          this.avatar = this.getSafeAvatarUrl(rawAvatar);
        } else {
          const isStud = (fbUser.uid && fbUser.uid.startsWith('stud_')) || email.includes('@studente.profmemmo.it');
          this.role = isSuperAdmin ? 'admin' : (isStud ? 'studente' : 'docente');
          this.plan = isSuperAdmin ? 'docente_ecosistema' : (isStud ? 'studente' : 'base');
          this.avatar = this.getSafeAvatarUrl('');
        }
      }
    } catch (e) {
      if (isSuperAdmin) {
        this.role = 'admin';
        this.plan = 'docente_ecosistema';
      }
    }

    this.saveSession();
    this.updateUI();
  },

  saveSession: function () {
    localStorage.setItem('pm_15min_user', JSON.stringify({
      email: (this.user && this.user.email) || '',
      role: this.role,
      plan: this.plan,
      name: this.name,
      avatar: this.avatar
    }));
  },

  updateUI: function () {
    const isGuest = !this.user || this.role === 'guest';
    const isAdmin = this.role === 'admin' || (this.user && this.user.email && this.user.email.toLowerCase() === 'prof.memmo@gmail.com');
    const isViandante = this.role === 'viandante' || String(this.plan || '').toLowerCase().includes('viandante');
    const roleLabel = isAdmin
      ? 'AMMINISTRATORE'
      : (isGuest ? 'OSPITE' : (this.role === 'studente' ? 'STUDENTE' : (isViandante ? 'VIANDANTE' : 'DOCENTE')));
    const displayName = isGuest ? 'ACCEDI' : this.name.toUpperCase();

    const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setEl('header-user-name', displayName);
    setEl('header-user-role', roleLabel);
    setEl('dropdown-user-name', isGuest ? 'ACCESSO DOCENTE' : displayName);
    setEl('dropdown-user-role-sub', isGuest ? 'ECOSISTEMA PROF. MEMMO' : roleLabel);

    const av = document.getElementById('header-user-avatar');
    if (av) av.src = this.avatar;

    const btnLogin = document.getElementById('btn-login-hub-dropdown');
    const btnProfile = document.getElementById('btn-profile-dropdown');
    if (btnLogin) btnLogin.style.display = isGuest ? 'flex' : 'none';
    if (btnProfile) btnProfile.style.display = isGuest ? 'none' : 'flex';
  },

  logout: async function () {
    try {
      if (window.fbAuth) await window.fbAuth.signOut();
    } catch (e) {}
    localStorage.removeItem('pm_15min_user');
    this.user = null;
    this.role = 'guest';
    this.plan = 'base';
    this.name = 'Ospite';
    this.avatar = this.getSafeAvatarUrl('');
    this.updateUI();
    if (window.App && typeof window.App.showView === 'function') {
      const schedaView = document.getElementById('view-scheda');
      if (schedaView && schedaView.classList.contains('active')) {
        window.App.showView('view-welcome');
      }
    }
  }
};
