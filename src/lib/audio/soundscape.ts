/**
 * LECTEUR MUSICAL AMBIANT — INSTRUMENTAL DU MARIAGE
 * -------------------------------------------------
 * - Lit `/audio/instrumental.mp3` en boucle continue à travers toute la navigation.
 * - Ne démarre JAMAIS sans geste explicite de l'utilisateur (clic sur le sceau ou bouton son).
 * - Fondu d'entrée (fade-in) et fondu de sortie (fade-out) progressifs pour une immersion douce.
 */

const TRACK_SRC = "/audio/instrumental.mp3";
const TARGET_VOLUME = 0.52;

class AmbientSoundEngine {
  private audio: HTMLAudioElement | null = null;
  private fadeTimer: number | null = null;
  private playing = false;

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === "undefined") return null;
    if (!this.audio) {
      const el = new Audio(TRACK_SRC);
      el.loop = true;
      el.preload = "metadata";
      el.volume = 0;
      el.setAttribute("playsinline", "true");
      this.audio = el;
    }
    return this.audio;
  }

  private clearFade(): void {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
  }

  public startAmbient(): boolean {
    const audio = this.ensureAudio();
    if (!audio) return false;

    this.clearFade();

    // Must be called synchronously inside a user gesture for iOS Safari / mobile compatibility
    if (audio.paused) {
      audio.volume = Math.min(audio.volume, 0.04);
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          this.playing = false;
        });
      }
    }

    this.playing = true;

    // Gentle fade-in to TARGET_VOLUME over ~1.4s
    this.fadeTimer = window.setInterval(() => {
      if (!this.audio) {
        this.clearFade();
        return;
      }
      const next = Math.min(TARGET_VOLUME, this.audio.volume + 0.035);
      this.audio.volume = next;
      if (next >= TARGET_VOLUME) {
        this.clearFade();
      }
    }, 90);

    return true;
  }

  public stopAmbient(): void {
    if (!this.audio) return;
    this.clearFade();
    this.playing = false;

    const el = this.audio;
    this.fadeTimer = window.setInterval(() => {
      const next = Math.max(0, el.volume - 0.08);
      el.volume = next;
      if (next <= 0.01) {
        el.volume = 0;
        el.pause();
        this.clearFade();
      }
    }, 55);
  }

  public isPlaying(): boolean {
    return this.playing && Boolean(this.audio && !this.audio.paused);
  }

  public playSealChime(): void {
    // Subtle crystalline shimmer layered softly when opening the wax seal
    if (typeof window === "undefined") return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    try {
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      [523.25, 659.25].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.12);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.12);
        gain.gain.linearRampToValueAtTime(0.028, now + idx * 0.12 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.12 + 1.0);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.12);
        osc.stop(now + idx * 0.12 + 1.05);
      });
    } catch {
      // ignore if Web Audio unavailable
    }
  }
}

export const soundEngine = new AmbientSoundEngine();
