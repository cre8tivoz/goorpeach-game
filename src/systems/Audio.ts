/**
 * Audio — central audio manager (CLAUDE.md rule 3).
 * One-shots use short trimmed assets + maxMs caps so loop files never stack.
 */
import Phaser from 'phaser';
import { AUDIO_PATHS, AUDIO_SFX } from '../config';

type SfxKey = keyof typeof AUDIO_PATHS;

/** Keys that must be time-capped — value is max playback ms from AUDIO_SFX. */
const TIMED_ONE_SHOTS: Partial<Record<SfxKey, number>> = {
  ozempicFire: AUDIO_SFX.ozempicFireMaxMs,
  heartLost: AUDIO_SFX.heartLostMaxMs,
  powerupPickup: AUDIO_SFX.powerupPickupMaxMs,
  gameoverSting: AUDIO_SFX.gameoverStingMaxMs,
  victorySting: AUDIO_SFX.victoryStingMaxMs,
  tiguanStart: AUDIO_SFX.tiguanStartMaxMs,
  tiguanFail: AUDIO_SFX.tiguanFailMaxMs,
  bossHit: AUDIO_SFX.bossHitMaxMs,
  engineRev: AUDIO_SFX.engineRevMaxMs,
  courierCrash: AUDIO_SFX.courierCrashMaxMs,
  tramBell: AUDIO_SFX.tramBellMaxMs,
  tramImpact: AUDIO_SFX.tramImpactMaxMs,
};

export class Audio {
  private music: Phaser.Sound.BaseSound | null = null;
  private currentMusicKey: string | null = null;
  private muted = false;
  private musicVolume = 0.65;
  private sfxVolume = 0.85;
  private readonly stopTimers = new Map<string, number>();
  /** Live one-shot instances we own, so replacement and expiry can destroy them. */
  private readonly timedSounds = new Map<string, Phaser.Sound.BaseSound>();

  constructor(private readonly soundManager: Phaser.Sound.BaseSoundManager) {}

  /** Call from MenuScene Start (user gesture). */
  async unlock(): Promise<void> {
    const sm = this.soundManager as Phaser.Sound.WebAudioSoundManager;
    if (typeof sm.unlock === 'function') {
      sm.unlock();
    }
    const ctx = (sm as unknown as { context?: AudioContext }).context;
    if (ctx?.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // Player can tap Start again.
      }
    }
  }

  playMusic(key: SfxKey, opts: { volume?: number; loop?: boolean } = {}): void {
    if (this.muted) return;
    // Returning to a scene must not restart its track. Keep the existing loop.
    if (this.currentMusicKey === key && this.music?.isPlaying) return;
    this.stopMusic();
    const audioKey = key as string;
    this.music = this.soundManager.add(audioKey, {
      loop: opts.loop ?? true,
      volume: opts.volume ?? this.musicVolume,
    });
    this.currentMusicKey = audioKey;
    this.music.play();
  }

  /** Scene-entry-safe music start. A missing or broken track never blocks a scene. */
  playMusicSafe(key: SfxKey): void {
    try {
      this.playMusic(key);
    } catch (e) {
      console.info('[Audio] music failed:', key, e);
    }
  }

  playSfx(key: SfxKey, volume = 1.0): void {
    if (this.muted) return;
    const capMs = TIMED_ONE_SHOTS[key];
    if (capMs !== undefined) {
      const seek = key === 'tramBell' ? AUDIO_SFX.tramBellSeekSec : AUDIO_SFX.courierCrashSeekSec;
      this.playTimedSfx(key, capMs, volume, seek);
      return;
    }
    const vol = Math.max(0, Math.min(1, volume * this.sfxVolume));
    this.soundManager.play(key as string, { volume: vol });
  }

  playTimedSfx(key: SfxKey, maxMs: number, volume = 1.0, seek = 0): void {
    if (this.muted) return;
    const audioKey = key as string;
    // Cut and destroy any previous instance of this key (stops fire-stack doubling).
    this.stopTimedSfx(key);
    this.resumeContext();
    const vol = Math.max(0, Math.min(1, volume * this.sfxVolume));

    // Own the instance. Bare play() cleans up on COMPLETE, but a stopped sound lingers.
    const sound = this.soundManager.add(audioKey, { volume: vol, seek });
    const finish = (): void => {
      this.clearStopTimer(key);
      if (this.timedSounds.get(audioKey) === sound) this.timedSounds.delete(audioKey);
      if (sound.isPlaying) sound.stop();
      sound.destroy();
    };
    sound.once(Phaser.Sound.Events.COMPLETE, finish);
    this.timedSounds.set(audioKey, sound);
    sound.play();

    const timer = window.setTimeout(finish, maxMs);
    this.stopTimers.set(audioKey, timer);
  }

  /** Tram ding — the generic timed path already uses add()+play. */
  playTramBell(volume = AUDIO_SFX.tramBellVolume): void {
    this.playTimedSfx('tramBell', AUDIO_SFX.tramBellMaxMs, volume, AUDIO_SFX.tramBellSeekSec);
  }

  playCourierCrash(volume = 1.0): void {
    this.playTimedSfx('courierCrash', AUDIO_SFX.courierCrashMaxMs, volume, AUDIO_SFX.courierCrashSeekSec);
  }

  stopTramBell(): void {
    this.stopTimedSfx('tramBell');
  }

  stopTimedSfx(key: SfxKey): void {
    const audioKey = key as string;
    this.clearStopTimer(key);
    const sound = this.timedSounds.get(audioKey);
    if (!sound) return;
    this.timedSounds.delete(audioKey);
    if (sound.isPlaying) sound.stop();
    sound.destroy();
  }

  stopSfx(key: SfxKey): void {
    this.stopTimedSfx(key);
  }

  stopAllSfx(): void {
    for (const key of [...this.timedSounds.keys()]) {
      this.stopTimedSfx(key as SfxKey);
    }
    this.stopTimers.clear();
    for (const sound of this.soundManager.getAllPlaying()) {
      if (sound !== this.music) {
        sound.stop();
      }
    }
  }

  stopMusic(): void {
    if (this.music) {
      this.music.stop();
      this.music.destroy();
      this.music = null;
    }
    this.currentMusicKey = null;
  }

  setMuted(m: boolean): void {
    this.muted = m;
    if (this.music) {
      (this.music as unknown as { setVolume(v: number): void }).setVolume(m ? 0 : this.musicVolume);
    }
  }

  toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  setMusicVolume(v: number): void {
    this.musicVolume = Math.max(0, Math.min(1, v));
    if (this.music && !this.muted) {
      (this.music as unknown as { setVolume(v: number): void }).setVolume(this.musicVolume);
    }
  }

  setSfxVolume(v: number): void {
    this.sfxVolume = Math.max(0, Math.min(1, v));
  }

  duck(factor = 0.3, restoreAfterMs = 650): void {
    if (!this.music || this.muted) return;
    const original = this.musicVolume;
    (this.music as unknown as { setVolume(v: number): void }).setVolume(original * factor);
    window.setTimeout(() => {
      if (this.music && !this.muted) {
        (this.music as unknown as { setVolume(v: number): void }).setVolume(original);
      }
    }, restoreAfterMs);
  }

  get isMuted(): boolean {
    return this.muted;
  }

  get currentMusic(): string | null {
    return this.currentMusicKey;
  }

  private clearStopTimer(key: SfxKey): void {
    const audioKey = key as string;
    const timer = this.stopTimers.get(audioKey);
    if (timer !== undefined) {
      clearTimeout(timer);
      this.stopTimers.delete(audioKey);
    }
  }

  private resumeContext(): void {
    const sm = this.soundManager as Phaser.Sound.WebAudioSoundManager;
    const ctx = (sm as unknown as { context?: AudioContext }).context;
    if (ctx?.state === 'suspended') {
      void ctx.resume();
    }
  }
}