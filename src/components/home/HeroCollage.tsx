import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/* Homepage hero picture: ZOUM's own work (ZAI, the Instagram page, the support
   desk, a job seeker's application) laid out on a deep-green panel. Drawn on a
   fixed 600 x 680 canvas and scaled to fit, so it composes the same at every width. */

const W = 600;
const H = 680;
const EASE = [0.16, 1, 0.3, 1] as const;

function Card({
  x,
  y,
  w,
  delay,
  children,
}: {
  x: number;
  y: number;
  w: number;
  delay: number;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="absolute"
      style={{ left: x, top: y, width: w }}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function HeroCollage() {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setScale(Math.min(el.clientWidth / W, el.clientHeight / H));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={box}
      aria-hidden
      className="relative h-full w-full overflow-hidden rounded-[28px] bg-[var(--brand-forest)]"
    >
      <div
        className="absolute left-1/2 top-1/2"
        style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        {/* Instagram page */}
        <Card x={352} y={78} w={226} delay={0.35}>
          <div className="rounded-[34px] bg-[#0b0f0d] p-2 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/10">
            <div className="overflow-hidden rounded-[27px] bg-white">
              <div className="flex items-center gap-2.5 px-3.5 pb-2.5 pt-4">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--brand)] text-[13px] font-bold text-[var(--brand-forest)]">
                  Z
                </span>
                <span className="leading-tight">
                  <span className="block text-[12px] font-semibold text-[#16201B]">
                    zoumconsultancy
                  </span>
                  <span className="block text-[10px] text-[#16201B]/60">Jaipur · Ahmedabad</span>
                </span>
              </div>
              <div className="grid grid-cols-3 gap-[2px]">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <img
                    key={n}
                    src={`/assets/social/post-${n}.jpg`}
                    alt=""
                    className="aspect-[4/5] w-full object-cover object-left-top"
                  />
                ))}
              </div>
              <div className="h-5" />
            </div>
          </div>
        </Card>

        {/* ZAI chat */}
        <Card x={24} y={52} w={318} delay={0.2}>
          <div className="overflow-hidden rounded-[22px] bg-white shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]">
            <div className="flex items-center gap-2.5 border-b border-black/5 px-4 py-3">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--brand)] text-[13px] font-bold text-[var(--brand-forest)]">
                Z
              </span>
              <span className="leading-tight">
                <span className="block text-[13px] font-semibold text-[#16201B]">ZAI</span>
                <span className="flex items-center gap-1 text-[10px] text-[#16201B]/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
                  ZOUM's assistant
                </span>
              </span>
            </div>
            <div className="space-y-2.5 px-4 py-4 text-[12.5px] leading-relaxed text-[#16201B]">
              <p className="ml-auto max-w-[82%] rounded-2xl rounded-br-md bg-[var(--brand-forest)] px-3.5 py-2 text-white">
                Can you build an AI chatbot for my business?
              </p>
              <p className="max-w-[90%] rounded-2xl rounded-bl-md bg-[#F1F5F2] px-3.5 py-2">
                Yes. We build chatbots for your website and WhatsApp that answer from your own FAQs
                and prices.
              </p>
              <div className="flex w-fit gap-1 rounded-2xl rounded-bl-md bg-[#F1F5F2] px-3.5 py-2.5">
                {[0, 1, 2].map((d) => (
                  <span
                    key={d}
                    className="zai-dot h-1.5 w-1.5 rounded-full bg-[#16201B]/40"
                    style={{ animationDelay: `${d * 0.16}s` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Support desk */}
        <Card x={20} y={360} w={300} delay={0.5}>
          <div className="overflow-hidden rounded-[20px] bg-white shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]">
            <div className="flex gap-1 border-b border-black/5 px-3 py-2.5 text-[11px]">
              {["All", "Calls", "Chat", "Email"].map((t, k) => (
                <span
                  key={t}
                  className={`rounded-full px-2.5 py-0.5 ${
                    k === 0
                      ? "bg-[var(--brand-forest)] font-semibold text-white"
                      : "text-[#16201B]/60"
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>
            {[
              ["PS", "Order status", "Chat", "Replied"],
              ["DK", "Refund request", "Email", "In progress"],
              ["AR", "Delivery time", "Call", "Called back"],
            ].map(([ini, t, ch, st]) => (
              <div
                key={t}
                className="flex items-center gap-2.5 border-b border-black/5 px-3 py-2.5 last:border-0"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#E6F2EA] text-[10px] font-semibold text-[var(--brand-forest)]">
                  {ini}
                </span>
                <span className="flex-1 leading-tight">
                  <span className="block text-[12px] font-semibold text-[#16201B]">{t}</span>
                  <span className="block text-[10px] text-[#16201B]/55">{ch}</span>
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    st === "In progress"
                      ? "bg-[#FFF4D6] text-[#7A5600]"
                      : "bg-[#E6F2EA] text-[var(--brand-deep)]"
                  }`}
                >
                  {st}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Job seeker's application */}
        <Card x={318} y={478} w={258} delay={0.65}>
          <div className="rounded-[20px] bg-white p-4 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#E6F2EA] text-[11px] font-semibold text-[var(--brand-forest)]">
                AS
              </span>
              <span className="leading-tight">
                <span className="block text-[12.5px] font-semibold text-[#16201B]">
                  Your application
                </span>
                <span className="block text-[10px] text-[#16201B]/60">Jaipur · Fresher</span>
              </span>
            </div>
            <ol className="mt-3 space-y-2">
              {(
                [
                  ["Profile reviewed", true],
                  ["Interview preparation", true],
                  ["Matched with openings", false],
                ] as const
              ).map(([t, done]) => (
                <li key={t} className="flex items-center gap-2 text-[11.5px] text-[#16201B]">
                  <span
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold ${
                      done
                        ? "bg-[var(--brand)] text-[var(--brand-forest)]"
                        : "border-2 border-dashed border-[var(--brand-deep)]/40"
                    }`}
                  >
                    {done ? "✓" : ""}
                  </span>
                  <span className={done ? "font-medium" : "text-[#16201B]/60"}>{t}</span>
                </li>
              ))}
            </ol>
          </div>
        </Card>
      </div>
    </div>
  );
}
