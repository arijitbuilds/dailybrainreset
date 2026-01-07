
/**
 * RECOMMENDED FILENAMES:
 * tap.mp3 - Soft button click
 * correct.mp3 - Pleasant chime for correct answer
 * success.mp3 - Celebratory short sound for completion
 */

class AudioService {
  private enabled: boolean = true;

  setEnabled(val: boolean) {
    this.enabled = val;
  }

  isEnabled() {
    return this.enabled;
  }

  play(type: 'tap' | 'correct' | 'success') {
    if (!this.enabled) return;

    // Use Web Audio API for fallback if files aren't found, 
    // but code assumes real assets would be placed in public/
    const audio = new Audio(`${type}.mp3`);
    audio.volume = 0.3;
    audio.play().catch(() => {
      // If file not found, we use Oscillator as fallback
      this.playFallback(type);
    });
  }

  private playFallback(type: 'tap' | 'correct' | 'success') {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;

      if (type === 'tap') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
      } else if (type === 'correct') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.2); // E5
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      } else if (type === 'success') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.1);
        osc.frequency.setValueAtTime(783.99, now + 0.2);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
        osc.start(now);
        osc.stop(now + 0.5);
      }
    } catch (e) {
      console.error("Audio fallback failed", e);
    }
  }
}

export const audioService = new AudioService();
