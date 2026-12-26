import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { isOfferActive, OFFER_ENDS_LABEL, OFFER_FROM, inr } from "@/lib/offer";

const KEY = "zoum-offer-dismissed-newyear-2027";
const GOLD = "#F5C542";

/** Small firework burst used in the card corner. */
function Burst({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <line
          key={i}
          x1="32"
          y1="20"
          x2="32"
          y2="6"
          stroke={i % 3 === 0 ? "#1fcb6b" : i % 3 === 1 ? GOLD : "#ffffff"}
          strokeWidth="2.4"
          strokeLinecap="round"
          transform={`rotate(${i * 30} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="3.5" fill={GOLD} />
    </svg>
  );
}

// Dismissible New Year offer card, bottom-left (ZAI and WhatsApp sit bottom-right).
// Shown only in the browser, so the prerendered HTML never goes stale.
export function OfferBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = localStorage.getItem(KEY) === "1";
    } catch {
      /* storage blocked: show it */
    }
    if (isOfferActive() && !dismissed) {
      const t = setTimeout(() => setShow(true), 1500);
      return () => clearTimeout(t);
    }
  }, []);

  if (!show) return null;

  const close = () => {
    setShow(false);
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <div
      role="region"
      aria-label="New Year offer"
      style={{
        background: "radial-gradient(120% 90% at 100% 0%, #2a2210 0%, #0b0b0b 55%)",
        color: "#ffffff",
        border: "1px solid rgba(245,197,66,0.35)",
      }}
      className="ny-card fixed z-[55] bottom-40 left-4 right-4 sm:bottom-6 sm:right-auto sm:left-6 sm:w-[350px] overflow-hidden rounded-2xl p-5 shadow-[0_24px_60px_-14px_rgba(245,197,66,0.35)]"
    >
      <style>{`
        @keyframes ny-pop { 0%,100% { transform: scale(.85); opacity: .55; } 50% { transform: scale(1.05); opacity: 1; } }
        @keyframes ny-in { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
        .ny-card { animation: ny-in .5s cubic-bezier(.16,1,.3,1) both; }
        .ny-burst { animation: ny-pop 2.2s ease-in-out infinite; transform-origin: center; }
        @media (prefers-reduced-motion: reduce) { .ny-card, .ny-burst { animation: none; } }
      `}</style>

      <Burst className="ny-burst pointer-events-none absolute bottom-3 right-5 h-16 w-16 opacity-80" />
      <Burst className="ny-burst pointer-events-none absolute bottom-16 right-20 h-9 w-9 opacity-60" />

      <button
        type="button"
        onClick={close}
        aria-label="Close New Year offer"
        className="absolute top-3 right-3 z-10 h-8 w-8 grid place-items-center rounded-full hover:bg-white/10"
      >
        <X className="h-4 w-4" />
      </button>

      <div className="text-[11px] uppercase tracking-[0.2em] font-bold" style={{ color: GOLD }}>
        New Year offer · till {OFFER_ENDS_LABEL}
      </div>
      <div className="mt-2 font-display text-[28px] leading-tight pr-8">
        Happy New Year{" "}
        <span style={{ color: GOLD }} className="italic">
          2027
        </span>
      </div>
      <p className="mt-2 text-sm leading-snug" style={{ color: "rgba(255,255,255,0.78)" }}>
        Start the year job-ready. Courses from{" "}
        <span className="font-display text-xl text-white">{inr(OFFER_FROM)}</span>
      </p>
      <ul className="mt-3 space-y-1 text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>
        <li>
          Career masterclasses <b className="text-white">₹599</b>{" "}
          <span className="line-through">₹999</span>
        </li>
        <li>
          AI Automation (n8n) <b className="text-white">₹999</b>{" "}
          <span className="line-through">₹1,499</span>
        </li>
        <li>
          Interview Mastery <b className="text-white">₹1,999</b>{" "}
          <span className="line-through">₹2,999</span>
        </li>
      </ul>
      <a
        href="/services/talent-development"
        onClick={close}
        style={{ backgroundColor: GOLD, color: "#1a1406" }}
        className="mt-4 inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold"
      >
        View courses
      </a>
    </div>
  );
}
