import { useEffect, useRef, useState } from "react";

/*
 * Lightweight, zero-CLS Christmas visual effects.
 *
 * Performance & reliability design:
 *  - SSR-safe: canvas mounts only on the client after browser idle (`requestIdleCallback` / timeout fallback)
 *    so it never competes with LCP hero rendering or initial hydration.
 *  - Pre-rendered offscreen sprite atlas: eliminates per-frame radial gradient / shadowBlur allocations.
 *  - GPU-friendly: single <canvas> element (1 DOM node), capped DPR (<= 1.5), and `pointer-events: none`.
 *  - Adaptive & respectful: honors `prefers-reduced-motion: reduce` (live listener), `navigator.connection.saveData`,
 *    scales flake count by viewport width & CPU cores, and pauses `requestAnimationFrame` when tab is hidden.
 */

interface Flake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  spriteIdx: number;
}

const MAX_DPR = 1.5;
const MAX_DT_SECONDS = 0.05;

function shouldDisableEffects(): boolean {
  if (typeof window === "undefined") return true;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return true;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return true;
  return false;
}

function getFlakeCount(width: number): number {
  const base = width < 640 ? 14 : width < 1024 ? 22 : 32;
  const cores = navigator.hardwareConcurrency ?? 4;
  return cores <= 2 ? Math.max(8, Math.floor(base * 0.5)) : base;
}

function createSnowSprites(): HTMLCanvasElement[] {
  const configs = [
    { size: 24, inner: "rgba(255, 255, 255, 0.95)", mid: "rgba(255, 255, 255, 0.45)" }, // Pure snow
    { size: 24, inner: "rgba(224, 242, 254, 0.92)", mid: "rgba(186, 230, 253, 0.35)" }, // Crisp ice tint
    { size: 24, inner: "rgba(255, 236, 179, 0.90)", mid: "rgba(255, 193, 7, 0.28)" },   // Subtle brand-gold sparkle
  ];

  return configs.map(({ size, inner, mid }) => {
    const offscreen = document.createElement("canvas");
    offscreen.width = size;
    offscreen.height = size;
    const octx = offscreen.getContext("2d");
    if (octx) {
      const half = size / 2;
      const grad = octx.createRadialGradient(half, half, 0, half, half, half);
      grad.addColorStop(0, inner);
      grad.addColorStop(0.42, mid);
      grad.addColorStop(1, "rgba(255, 255, 255, 0)");
      octx.fillStyle = grad;
      octx.fillRect(0, 0, size, size);
    }
    return offscreen;
  });
}

function spawnFlake(width: number, height: number, randomY: boolean): Flake {
  const depth = Math.random(); // 0 = far/small/slow, 1 = near/larger/faster
  const size = 4 + depth * 6.5;
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -size - Math.random() * 24,
    vx: (Math.random() - 0.5) * 10,
    vy: 20 + depth * 28,
    size,
    alpha: 0.25 + depth * 0.42,
    swayAmp: 8 + Math.random() * 14,
    swayFreq: 0.6 + Math.random() * 0.9,
    phase: Math.random() * Math.PI * 2,
    // ~80% white/ice flakes, ~20% subtle warm gold
    spriteIdx: Math.random() < 0.8 ? (Math.random() < 0.6 ? 0 : 1) : 2,
  };
}

export const ChristmasSnowfall = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  // Defer enabling until after initial paint/idle and subscribe to reduced-motion changes
  useEffect(() => {
    if (typeof window === "undefined") return;

    const mql = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const syncPreference = () => {
      setEnabled(!shouldDisableEffects());
    };

    let idleHandle: number | undefined;
    let timerHandle: ReturnType<typeof setTimeout> | undefined;

    if ("requestIdleCallback" in window) {
      idleHandle = window.requestIdleCallback(syncPreference, { timeout: 1500 });
    } else {
      timerHandle = setTimeout(syncPreference, 700);
    }

    mql?.addEventListener?.("change", syncPreference);

    return () => {
      if (idleHandle !== undefined && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleHandle);
      }
      if (timerHandle !== undefined) {
        clearTimeout(timerHandle);
      }
      mql?.removeEventListener?.("change", syncPreference);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const sprites = createSnowSprites();
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);

    const configureCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    configureCanvas();

    let flakes: Flake[] = Array.from({ length: getFlakeCount(width) }, () =>
      spawnFlake(width, height, true)
    );

    let rafId: number | null = null;
    let lastTime = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      if (document.hidden) {
        rafId = null;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, MAX_DT_SECONDS);
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy * dt;
        f.x += (f.vx + Math.sin(elapsed * f.swayFreq + f.phase) * f.swayAmp) * dt;

        if (f.y > height + f.size) {
          flakes[i] = spawnFlake(width, height, false);
          continue;
        }
        if (f.x < -f.size) f.x = width + f.size;
        else if (f.x > width + f.size) f.x = -f.size;

        ctx.globalAlpha = f.alpha;
        ctx.drawImage(sprites[f.spriteIdx], f.x - f.size * 0.5, f.y - f.size * 0.5, f.size, f.size);
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId !== null || document.hidden) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        startLoop();
      }
    };

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const nextWidth = window.innerWidth;
        const nextHeight = window.innerHeight;
        // Ignore minor mobile URL-bar height shifts while scrolling
        if (nextWidth === width && Math.abs(nextHeight - height) < 100) return;

        width = nextWidth;
        height = nextHeight;
        configureCanvas();

        const targetCount = getFlakeCount(width);
        if (flakes.length < targetCount) {
          while (flakes.length < targetCount) {
            flakes.push(spawnFlake(width, height, true));
          }
        } else if (flakes.length > targetCount) {
          flakes = flakes.slice(0, targetCount);
        }
      }, 150);
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("resize", handleResize, { passive: true });
    startLoop();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", handleResize);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-40"
    />
  );
};

/*
 * Subtle warm fairy lights anchored along the bottom edge of the fixed Header.
 * Uses pure CSS `opacity` + `transform` animations (GPU-composited, zero JS overhead, zero CLS).
 */
const HEADER_BULBS = [
  { color: "#FFB703", glow: "rgba(255,183,3,0.55)", mobile: true },
  { color: "#EF4444", glow: "rgba(239,68,68,0.5)", mobile: false },
  { color: "#FFF8DC", glow: "rgba(255,248,220,0.5)", mobile: true },
  { color: "#10B981", glow: "rgba(16,185,129,0.5)", mobile: false },
  { color: "#FFB703", glow: "rgba(255,183,3,0.55)", mobile: true },
  { color: "#EF4444", glow: "rgba(239,68,68,0.5)", mobile: false },
  { color: "#10B981", glow: "rgba(16,185,129,0.5)", mobile: true },
  { color: "#FFF8DC", glow: "rgba(255,248,220,0.5)", mobile: false },
  { color: "#FFB703", glow: "rgba(255,183,3,0.55)", mobile: true },
  { color: "#EF4444", glow: "rgba(239,68,68,0.5)", mobile: false },
  { color: "#10B981", glow: "rgba(16,185,129,0.5)", mobile: true },
  { color: "#FFF8DC", glow: "rgba(255,248,220,0.5)", mobile: false },
  { color: "#FFB703", glow: "rgba(255,183,3,0.55)", mobile: true },
  { color: "#EF4444", glow: "rgba(239,68,68,0.5)", mobile: false },
  { color: "#10B981", glow: "rgba(16,185,129,0.5)", mobile: true },
  { color: "#FFF8DC", glow: "rgba(255,248,220,0.5)", mobile: false },
] as const;

export const ChristmasHeaderLights = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute left-0 right-0 -bottom-[3px] flex items-center justify-between px-4 sm:px-8 overflow-hidden"
  >
    {HEADER_BULBS.map((bulb, idx) => (
      <span
        key={idx}
        className={`${bulb.mobile ? "block" : "hidden sm:block"} w-1.5 h-1.5 rounded-full ${
          idx % 2 === 0 ? "christmas-bulb-a" : "christmas-bulb-b"
        }`}
        style={{
          backgroundColor: bulb.color,
          boxShadow: `0 0 6px 1px ${bulb.glow}`,
        }}
      />
    ))}
  </div>
);
