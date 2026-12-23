/**
 * Prof. Memmo — AudioEngine (Sottofondo didattico compatibile con pm_sound_muted)
 * Credit obbligatorio: FREETOUSE.COM/MUSIC
 */

window.AudioEngine = {
  tracks: [
    {
      title: 'Aylex - Where We Belong',
      url: 'https://prof-memmo.github.io/prof-memmo-gestione-siti/assets/Musica/Aylex%20-%20Where%20We%20Belong%20(freetouse.com).mp3'
    },
    {
      title: 'Aylex - Travelling',
      url: 'https://prof-memmo.github.io/prof-memmo-gestione-siti/assets/Musica/Aylex%20-%20Travelling%20(freetouse.com).mp3'
    }
  ],
  currentIndex: 0,
  audio: null,
  isPlaying: false,
  isMuted: localStorage.getItem('pm_sound_muted') === 'true',

  init: function () {
    this.audio = new Audio();
    this.audio.loop = true;
    this.audio.volume = 0.28;
    this.updateUI();
  },

  togglePlay: function () {
    if (!this.audio) this.init();
    if (this.isMuted) {
      this.isMuted = false;
      localStorage.setItem('pm_sound_muted', 'false');
    }
    if (this.isPlaying) {
      this.audio.pause();
      this.isPlaying = false;
    } else {
      const track = this.tracks[this.currentIndex];
      if (this.audio.src !== track.url) this.audio.src = track.url;
      this.audio.play().then(() => {
        this.isPlaying = true;
        this.updateUI();
      }).catch(() => {
        this.isPlaying = false;
        this.updateUI();
      });
    }
    this.updateUI();
  },

  prevTrack: function () {
    this.currentIndex = (this.currentIndex - 1 + this.tracks.length) % this.tracks.length;
    if (this.isPlaying && this.audio) {
      this.audio.src = this.tracks[this.currentIndex].url;
      this.audio.play().catch(() => {});
    }
    this.updateUI();
  },

  nextTrack: function () {
    this.currentIndex = (this.currentIndex + 1) % this.tracks.length;
    if (this.isPlaying && this.audio) {
      this.audio.src = this.tracks[this.currentIndex].url;
      this.audio.play().catch(() => {});
    }
    this.updateUI();
  },

  toggleMute: function () {
    this.isMuted = !this.isMuted;
    localStorage.setItem('pm_sound_muted', this.isMuted ? 'true' : 'false');
    if (this.audio) {
      this.audio.muted = this.isMuted;
      if (this.isMuted && this.isPlaying) {
        this.audio.pause();
        this.isPlaying = false;
      }
    }
    this.updateUI();
  },

  updateUI: function () {
    const titleEl = document.getElementById('music-track-title');
    if (titleEl) titleEl.textContent = this.tracks[this.currentIndex].title;

    const playBtn = document.getElementById('music-play-btn');
    if (playBtn) {
      playBtn.innerHTML = this.isPlaying
        ? '<i class="fa-solid fa-pause"></i>'
        : '<i class="fa-solid fa-play"></i>';
    }

    const muteBtn = document.getElementById('music-mute-toggle-btn');
    if (muteBtn) {
      muteBtn.innerHTML = this.isMuted
        ? '<i class="fa-solid fa-volume-xmark"></i> Attiva Musica'
        : '<i class="fa-solid fa-volume-high"></i> Disattiva Musica';
    }
  }
};
