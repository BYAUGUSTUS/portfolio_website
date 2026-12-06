// filepath: lib/soundEngine.ts
"use client";

export type SoundName =
  | "key-click"
  | "hover-tick"
  | "paper-slide"
  | "stamp-thud"
  | "easter-egg";

const SOUND_PATHS: Record<SoundName, string> = {
  "key-click": "/sounds/key-click.wav",
  "hover-tick": "/sounds/hover-tick.wav",
  "paper-slide": "/sounds/paper-slide.wav",
  "stamp-thud": "/sounds/stamp-thud.wav",
  "easter-egg": "/sounds/easter-egg.wav",
};

const SOUND_VOLUMES: Record<SoundName, number> = {
  "key-click": 0.45,
  "hover-tick": 0.18,
  "paper-slide": 0.42,
  "stamp-thud": 0.5,
  "easter-egg": 0.55,
};

type Listener = (muted: boolean) => void;

class SoundEngine {
  private pool: Partial<Record<SoundName, HTMLAudioElement>> = {};
  private muted: boolean = false;
  private initialized: boolean = false;
  private lastTickTime: number = 0;
  private listeners: Set<Listener> = new Set();

  private init() {
    if (typeof window === "undefined" || this.initialized) return;
    this.initialized = true;

    const saved = localStorage.getItem("augustus-sound-muted");
    if (saved === "true") {
      this.muted = true;
    }

    (Object.keys(SOUND_PATHS) as SoundName[]).forEach((name) => {
      const audio = new Audio(SOUND_PATHS[name]);
      audio.preload = "auto";
      audio.volume = SOUND_VOLUMES[name];
      this.pool[name] = audio;
    });
  }

  public subscribe(listener: Listener): () => void {
    this.init();
    this.listeners.add(listener);
    listener(this.muted);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public isMuted(): boolean {
    this.init();
    return this.muted;
  }

  public toggleMute(): boolean {
    this.init();
    this.muted = !this.muted;
    if (typeof window !== "undefined") {
      localStorage.setItem("augustus-sound-muted", String(this.muted));
    }
    this.listeners.forEach((fn) => fn(this.muted));
    if (!this.muted) {
      this.play("stamp-thud");
    }
    return this.muted;
  }

  public play(name: SoundName) {
    if (typeof window === "undefined") return;
    this.init();
    if (this.muted) return;

    // Throttle rapid hover ticks (e.g., sweeping over 3D GitHub bars)
    if (name === "hover-tick") {
      const now = performance.now();
      if (now - this.lastTickTime < 55) return;
      this.lastTickTime = now;
    }

    const base = this.pool[name];
    if (!base) return;

    try {
      // Clone node so rapid clicks overlap cleanly without cutting off
      const instance = base.cloneNode(true) as HTMLAudioElement;
      instance.volume = SOUND_VOLUMES[name];
      instance.play().catch(() => {
        // Ignore browser autoplay block prior to first user gesture
      });
    } catch {
      // Safe fallback
    }
  }
}

export const sound = new SoundEngine();