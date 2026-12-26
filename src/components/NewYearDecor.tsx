import { useEffect, useRef, useState, type CSSProperties } from "react";
import { isOfferActive } from "@/lib/offer";

// New Year touches: gentle snowfall with twinkling gold "stardust" over the
// whole screen, plus a few firework bursts at the top of the page. Switches
// off with the offer (see src/lib/offer.ts), renders only in the browser,
// never blocks clicks, pauses in background tabs, and shows a still frame for
// people who prefer reduced motion.

const bursts = [
  { left: "8%", top: 70, size: 90, delay: 0.4, color: "#F5C542" },
  { left: "88%", top: 110, size: 110, delay: 1.6, color: "#1fcb6b" },
  { left: "72%", top: 40, size: 70, delay: 2.8, color: "#F5C542" },
  { left: "22%", top: 150, size: 64, delay: 3.6, color: "#1fcb6b" },
];

function Firework({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
      {Array.from({ length: 14 }, (_, i) => (
        <line
          key={i}
          x1="50"
          y1="38"
          x2="50"
          y2="8"
          stroke={i % 2 ? color : "#E8B931"}
          strokeWidth="2"
          strokeLinecap="round"
          transform={`rotate(${(i * 360) / 14} 50 50)`}
        />
      ))}
    </svg>
  );
}

type Flake = { x: number; y: number; r: number; speed: number; sway: number; phase: number };
type Star = {
  x: number;
  y: number;
  size: number;
  phase: number;
  rate: number;
  vy: number;
  gold: boolean;
};

function SnowAndStardust() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let flakes: Flake[] = [];
    let stars: Star[] = [];

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const scale = Math.max(0.45, Math.min((w * h) / (1440 * 900), 1.4));
      flakes = Array.from({ length: Math.round(70 * scale) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.2 + Math.random() * 2.6,
        speed: 0.25 + Math.random() * 0.75,
        sway: 0.3 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
      }));
      stars = Array.from({ length: Math.round(26 * scale) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        size: 2.5 + Math.random() * 4.5,
        phase: Math.random() * Math.PI * 2,
        rate: 0.6 + Math.random() * 1.4,
        vy: 0.08 + Math.random() * 0.2,
        gold: Math.random() > 0.3,
      }));
    };

    const drawFlake = (f: Flake) => {
      // soft white centre with a cool edge, so it shows on the light page too
      const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 1.6);
      g.addColorStop(0, "rgba(255,255,255,0.95)");
      g.addColorStop(0.55, "rgba(200,214,232,0.9)");
      g.addColorStop(1, "rgba(160,182,206,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r * 1.6, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawStar = (s: Star, t: number) => {
      const tw = 0.5 + 0.5 * Math.sin(t * s.rate + s.phase); // 0..1 twinkle
      const size = s.size * (0.55 + 0.6 * tw);
      const rgb = s.gold ? "245,197,66" : "255,255,255";
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.globalAlpha = 0.25 + 0.75 * tw;
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 1.8);
      g.addColorStop(0, `rgba(${rgb},0.55)`);
      g.addColorStop(1, `rgba(${rgb},0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, size * 1.8, 0, Math.PI * 2);
      ctx.fill();
      // four-point sparkle
      ctx.fillStyle = s.gold ? "#E8B931" : "#ffffff";
      const k = size * 0.22;
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.quadraticCurveTo(k, -k, size, 0);
      ctx.quadraticCurveTo(k, k, 0, size);
      ctx.quadraticCurveTo(-k, k, -size, 0);
      ctx.quadraticCurveTo(-k, -k, 0, -size);
      ctx.fill();
      ctx.restore();
    };

    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 16.67, 3);
      last = now;
      const t = now / 1000;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.speed * dt;
        f.x += Math.sin(t * 0.8 + f.phase) * f.sway * 0.35 * dt;
        if (f.y > h + 6) {
          f.y = -6;
          f.x = Math.random() * w;
        }
        drawFlake(f);
      }
      for (const s of stars) {
        s.y += s.vy * dt;
        if (s.y > h + 10) {
          s.y = -10;
          s.x = Math.random() * w;
        }
        drawStar(s, t);
      }
      if (!still) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const onVisibility = () => (document.hidden ? cancelAnimationFrame(raf) : start());
    const onResize = () => {
      setup();
      if (still) frame(performance.now());
    };

    setup();
    if (still) {
      frame(performance.now());
    } else {
      start();
      document.addEventListener("visibilitychange", onVisibility);
    }
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="pointer-events-none fixed inset-0 z-[45] h-full w-full"
      aria-hidden="true"
    />
  );
}

export function NewYearDecor() {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(isOfferActive()), []);
  if (!on) return null;

  return (
    <>
      <SnowAndStardust />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-40 h-[40vh] overflow-hidden"
        aria-hidden="true"
      >
        <style>{`
          @keyframes ny-burst {
            0%, 55% { transform: scale(.2); opacity: 0; }
            65% { opacity: .85; }
            100% { transform: scale(1); opacity: 0; }
          }
          .ny-fw { animation: ny-burst 4.5s ease-out var(--delay) infinite; }
          @media (prefers-reduced-motion: reduce) { .ny-fw { animation: none; opacity: .35; } }
        `}</style>
        {bursts.map((b, i) => (
          <div
            key={i}
            className="ny-fw absolute -translate-x-1/2"
            style={
              {
                left: b.left,
                top: b.top,
                width: b.size,
                height: b.size,
                "--delay": `${b.delay}s`,
              } as CSSProperties
            }
          >
            <Firework color={b.color} />
          </div>
        ))}
      </div>
    </>
  );
}
