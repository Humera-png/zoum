/* The homepage's business-service visuals: ZOUM's own work drawn as live UI
   instead of stock photos. Each fills its parent (position it relative + sized). */

const stage =
  "absolute inset-0 flex items-center justify-center p-6 sm:p-10 [&>*]:origin-center lg:[&>*]:scale-[1.14] 2xl:[&>*]:scale-[1.25]";

/* AI chatbots and automation: ZAI, the assistant on zoumconsultancy.com */
export function ZaiVisual() {
  return (
    <div className={`${stage} bg-[#E6F2EA]`}>
      <div className="w-full max-w-[420px]">
        <div className="rounded-[22px] bg-white shadow-[0_30px_60px_-30px_rgba(7,59,34,0.35)] ring-1 ring-black/5 overflow-hidden">
          <div className="flex items-center gap-3 border-b border-black/5 px-5 py-4">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--brand)] font-display text-[15px] font-semibold text-[var(--brand-forest)]">
              Z
            </span>
            <span className="leading-tight">
              <span className="block text-[15px] font-semibold">ZAI</span>
              <span className="flex items-center gap-1.5 text-xs text-[#16201B]/60">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" /> ZOUM's assistant
              </span>
            </span>
          </div>
          <div className="space-y-3 px-5 py-5 text-[13px] sm:text-[14px] leading-relaxed">
            <p className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-[var(--brand-forest)] px-4 py-2.5 text-white">
              Can you build an AI chatbot for my business?
            </p>
            <p className="max-w-[88%] rounded-2xl rounded-bl-md bg-[#F1F5F2] px-4 py-2.5">
              Yes. We build chatbots for your website and WhatsApp that answer from your own FAQs,
              prices and policies, and pass the chat to your team when a person is needed.
            </p>
            <div className="flex w-fit gap-1 rounded-2xl rounded-bl-md bg-[#F1F5F2] px-4 py-3">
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
        <div className="mt-4 hidden sm:flex items-center justify-center gap-2 text-[12px] font-medium text-[var(--brand-forest)]">
          {["WhatsApp message", "AI agent", "Your CRM"].map((t, k) => (
            <span key={t} className="flex items-center gap-2">
              {k > 0 && <span className="h-px w-5 bg-[var(--brand-deep)]/40" />}
              <span className="rounded-full bg-white px-3 py-1.5 ring-1 ring-black/5">{t}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Custom software: NaviaLabs, the stock platform ZOUM built (see the case study) */
export function AppVisual() {
  const rows = [
    ["PA", "A4 printer paper", "Jaipur", "Low stock", "bg-[#EAFF2A] text-[#1E1F1D]"],
    ["SB", "Steel water bottle", "Ahmedabad", "On order", "bg-white text-[#1E1F1D]"],
    ["UC", "USB-C cable", "Online store", "In transfer", "bg-white text-[#1E1F1D]"],
    ["RN", "Ruled notebook", "Jaipur", "In stock", "bg-transparent text-[#E8E7E2]/70"],
  ];
  return (
    <div className={`${stage} bg-[var(--brand-forest)]`}>
      <div className="w-full max-w-[460px] rounded-[22px] bg-[#2E2F2D] p-3 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)]">
        <div className="flex items-center justify-between px-2 pb-3 pt-1">
          <span className="flex items-center gap-2 text-[13px] font-semibold text-[#E8E7E2]">
            <span className="flex gap-[3px]">
              <span className="h-4 w-[7px] -skew-y-[20deg] rounded-[2px] bg-[#E8E7E2]" />
              <span className="h-4 w-[7px] -skew-y-[20deg] rounded-[2px] bg-[#EAFF2A]" />
            </span>
            navialabs
          </span>
          <span className="flex gap-1.5 text-[11px]">
            <span className="rounded-full bg-[#E8E7E2] px-2.5 py-1 font-semibold text-[#1E1F1D]">
              Stock
            </span>
            <span className="rounded-full px-2.5 py-1 text-[#E8E7E2]/70">Orders</span>
            <span className="rounded-full px-2.5 py-1 text-[#E8E7E2]/70">Transfers</span>
          </span>
        </div>
        <div className="rounded-[16px] bg-[#E8E7E2] p-3">
          <div className="px-1 pb-2 text-[12px] font-medium text-[#6B6C68]">All locations</div>
          <ul className="space-y-1.5">
            {rows.map(([ini, name, loc, status, pill], k) => (
              <li
                key={name}
                className={`flex items-center gap-3 rounded-[12px] px-3 py-2.5 ${
                  k === 0 ? "bg-[#2E2F2D] text-[#E8E7E2]" : "bg-[#FAF9F6] text-[#1E1F1D]"
                }`}
              >
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[11px] font-semibold ${
                    k === 0 ? "bg-[#3F403E]" : "bg-[#E8E7E2]"
                  }`}
                >
                  {ini}
                </span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block truncate text-[13px] font-semibold">{name}</span>
                  <span
                    className={`block text-[11px] ${k === 0 ? "text-[#E8E7E2]/60" : "text-[#6B6C68]"}`}
                  >
                    {loc}
                  </span>
                </span>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    k === 0 ? pill : "bg-[#E8E7E2] text-[#1E1F1D]"
                  }`}
                >
                  {status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* Websites and SEO: a site, and the search result that brings people to it */
export function WebVisual() {
  return (
    <div className={`${stage} bg-[#EEF1EC]`}>
      <div className="relative w-full max-w-[460px] pb-14">
        <div className="overflow-hidden rounded-[18px] bg-white shadow-[0_30px_60px_-30px_rgba(7,59,34,0.3)] ring-1 ring-black/5">
          <div className="flex items-center gap-2 border-b border-black/5 px-4 py-3">
            <span className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
              <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
              <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
            </span>
            <span className="ml-2 flex-1 rounded-full bg-[#F1F5F2] px-3 py-1 text-[11px] text-[#16201B]/60">
              yourbusiness.com
            </span>
          </div>
          <div className="grid grid-cols-[1.1fr_1fr] gap-4 p-5">
            <div>
              <div className="h-2 w-14 rounded-full bg-[var(--brand)]/60" />
              <div className="mt-3 space-y-1.5">
                <div className="h-4 w-full rounded bg-[#16201B]/85" />
                <div className="h-4 w-4/5 rounded bg-[#16201B]/85" />
              </div>
              <div className="mt-3 space-y-1">
                <div className="h-1.5 w-full rounded bg-[#16201B]/15" />
                <div className="h-1.5 w-11/12 rounded bg-[#16201B]/15" />
                <div className="h-1.5 w-3/4 rounded bg-[#16201B]/15" />
              </div>
              <div className="mt-4 h-6 w-24 rounded-full bg-[var(--brand)]" />
            </div>
            <div className="grid min-h-[120px] grid-rows-2 gap-2">
              <div className="rounded-[10px] bg-[#E6F2EA]" />
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-[10px] bg-[var(--brand)]/25" />
                <div className="rounded-[10px] bg-[var(--brand-forest)]/85" />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute -bottom-0 left-6 right-10 rounded-[16px] bg-white p-4 shadow-[0_24px_50px_-24px_rgba(7,59,34,0.35)] ring-1 ring-black/5">
          <div className="flex items-center gap-2 rounded-full bg-[#F1F5F2] px-3 py-1.5 text-[11px] text-[#16201B]/70">
            <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-foreground/50" />
            website developer near me
          </div>
          <div className="mt-3 text-[11px] text-[var(--brand-deep)]">zoumconsultancy.com</div>
          <div className="text-[14px] font-semibold leading-snug text-[#1a4fc4]">
            ZOUM Consultancy: AI, IT, BPO &amp; Careers
          </div>
        </div>
      </div>
    </div>
  );
}

/* Social media: ZOUM's own Instagram carousel */
export function SocialVisual() {
  return (
    <div className={`${stage} bg-[#E6F2EA]`}>
      <div className="w-[min(64%,300px)] sm:w-[min(78%,300px)] rounded-[38px] bg-[#0b0f0d] p-2.5 shadow-[0_40px_80px_-40px_rgba(7,59,34,0.55)]">
        <div className="overflow-hidden rounded-[30px] bg-white">
          <div className="flex items-center gap-3 px-4 pb-3 pt-5">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--brand)] font-display text-base font-semibold text-[var(--brand-forest)]">
              Z
            </span>
            <span className="leading-tight">
              <span className="block text-[13px] font-semibold">zoumconsultancy</span>
              <span className="block text-[11px] text-[#16201B]/60">Jaipur · Ahmedabad</span>
            </span>
          </div>
          <p className="px-4 pb-3 text-[12px] leading-snug text-[#16201B]/80">
            AI, software, BPO and career courses. Book a free call.
          </p>
          <div className="flex gap-2 px-4 pb-4">
            <span className="flex-1 rounded-lg bg-[var(--brand)] py-1.5 text-center text-[12px] font-semibold text-[var(--brand-forest)]">
              Follow
            </span>
            <span className="flex-1 rounded-lg bg-[#EEF1EC] py-1.5 text-center text-[12px] font-semibold">
              Message
            </span>
          </div>
          <div className="grid grid-cols-3 gap-[2px]">
            {[1, 2, 3, 4, 5, 6].map((n, k) => (
              <img
                key={k}
                src={`/assets/social/post-${n}.jpg`}
                alt=""
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-left-top"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* BPO: the shared support desk our team works from */
export function BpoVisual() {
  const rows = [
    ["PS", "Order status", "Chat", "Replied"],
    ["DK", "Refund request", "Email", "In progress"],
    ["AR", "Delivery time", "Call", "Called back"],
    ["MJ", "Update my address", "WhatsApp", "Replied"],
  ];
  return (
    <div className={`${stage} bg-[var(--brand-forest)]`}>
      <div className="w-full max-w-[440px] overflow-hidden rounded-[22px] bg-white shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)]">
        <div className="flex gap-1.5 border-b border-black/5 px-4 py-3 text-[12px]">
          {["All", "Calls", "Chat", "Email"].map((t, k) => (
            <span
              key={t}
              className={`rounded-full px-3 py-1 ${
                k === 0 ? "bg-[var(--brand-forest)] font-semibold text-white" : "text-[#16201B]/60"
              }`}
            >
              {t}
            </span>
          ))}
        </div>
        <ul className="divide-y divide-black/5">
          {rows.map(([ini, topic, ch, st]) => (
            <li key={topic} className="flex items-center gap-3 px-4 py-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#E6F2EA] text-[11px] font-semibold text-[var(--brand-forest)]">
                {ini}
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block text-[13px] font-semibold">{topic}</span>
                <span className="block text-[11px] text-[#16201B]/55">{ch}</span>
              </span>
              <span
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                  st === "In progress"
                    ? "bg-[#FFF4D6] text-[#7A5600]"
                    : "bg-[#E6F2EA] text-[var(--brand-deep)]"
                }`}
              >
                {st}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* Find a job: a job seeker's progress with ZOUM, from profile to matched openings */
export function JobsVisual() {
  const steps = [
    ["Profile sent", true],
    ["Reviewed by ZOUM", true],
    ["Interview preparation", true],
    ["Matched with openings", false],
  ] as const;
  return (
    <div className={`${stage} bg-[#EEF1EC]`}>
      <div className="w-full max-w-[400px] rounded-[22px] bg-white p-5 shadow-[0_30px_60px_-30px_rgba(7,59,34,0.35)] ring-1 ring-black/5">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#E6F2EA] text-[13px] font-semibold text-[var(--brand-forest)]">
            AS
          </span>
          <span className="leading-tight">
            <span className="block text-[14px] font-semibold">Your application</span>
            <span className="block text-[12px] text-[#16201B]/60">Jaipur · Fresher</span>
          </span>
        </div>
        <ol className="mt-5 space-y-3">
          {steps.map(([t, done]) => (
            <li key={t} className="flex items-center gap-3 text-[13px]">
              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold ${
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
        <div className="mt-5 border-t border-black/5 pt-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--brand-deep)]">
            Roles you can apply for
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {["Customer support", "Telecaller", "IT support", "HR executive", "Back office"].map(
              (r) => (
                <span
                  key={r}
                  className="rounded-full bg-[#EEF1EC] px-3 py-1 text-[12px] font-medium"
                >
                  {r}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- How a project runs: one picture per step ---------- */

const card =
  "w-full max-w-[400px] rounded-[22px] bg-white p-5 text-[#16201B] shadow-[0_30px_60px_-30px_rgba(7,59,34,0.35)] ring-1 ring-black/5";
const tick = "grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold";

/* Step 1: booking the free call */
export function StepCallVisual() {
  const slots = ["10:00", "11:30", "14:00", "16:30"];
  return (
    <div className={`${stage} bg-[var(--brand-forest)]`}>
      <div className={card}>
        <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--brand-deep)]">
          Free consultation
        </div>
        <div className="mt-1.5 text-[18px] font-semibold">Book a call with ZOUM</div>
        <div className="mt-1 text-[12px] text-[#16201B]/60">
          Video or phone, in your working hours
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {slots.map((t, k) => (
            <span
              key={t}
              className={`rounded-xl px-3 py-2.5 text-center text-[13px] font-semibold ${
                k === 1 ? "bg-[var(--brand-forest)] text-white" : "bg-[#F1F5F2] text-[#16201B]/80"
              }`}
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-4 rounded-xl bg-[var(--brand)] py-2.5 text-center text-[13px] font-semibold text-[var(--brand-forest)]">
          Confirm the call
        </div>
      </div>
    </div>
  );
}

/* Step 2: the written plan and quote */
export function StepPlanVisual() {
  return (
    <div className={`${stage} bg-[#D9E8DE]`}>
      <div className={card}>
        <div className="flex items-center justify-between">
          <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--brand-deep)]">
            Project plan
          </div>
          <span className="rounded-full bg-[#E6F2EA] px-2.5 py-1 text-[11px] font-semibold text-[var(--brand-deep)]">
            Sent for approval
          </span>
        </div>
        <div className="mt-2 text-[18px] font-semibold">WhatsApp chatbot</div>
        <div className="mt-4 text-[12px] font-semibold text-[#16201B]/60">Scope</div>
        <ul className="mt-2 space-y-2 text-[13px]">
          {[
            "Answers questions from your FAQs and prices",
            "Takes bookings and sends them to your team",
            "Hands the chat to a person when needed",
          ].map((t) => (
            <li key={t} className="flex gap-2">
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-deep)]" />
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-black/5 pt-4 text-[12px]">
          <div>
            <div className="text-[#16201B]/60">Timeline</div>
            <div className="mt-0.5 font-semibold">Steps, week by week</div>
          </div>
          <div>
            <div className="text-[#16201B]/60">Price</div>
            <div className="mt-0.5 font-semibold">Fixed, in writing</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Step 3: building and testing */
export function StepBuildVisual() {
  const items = [
    ["Chatbot set up with your FAQs", "done"],
    ["Tested with your real questions", "done"],
    ["Connected to your WhatsApp number", "now"],
    ["Your team reviews it", "next"],
  ] as const;
  return (
    <div className={`${stage} bg-[var(--brand-forest)]`}>
      <div className={card}>
        <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--brand-deep)]">
          Build and test
        </div>
        <div className="mt-1.5 text-[18px] font-semibold">You see each stage as it's ready</div>
        <ol className="mt-4 space-y-3">
          {items.map(([t, st]) => (
            <li key={t} className="flex items-center gap-3 text-[13px]">
              <span
                className={`${tick} ${
                  st === "done"
                    ? "bg-[var(--brand)] text-[var(--brand-forest)]"
                    : st === "now"
                      ? "border-2 border-[var(--brand-deep)]"
                      : "border-2 border-dashed border-[#16201B]/25"
                }`}
              >
                {st === "done" ? (
                  "✓"
                ) : st === "now" ? (
                  <span className="zai-dot h-1.5 w-1.5 rounded-full bg-[var(--brand-deep)]" />
                ) : (
                  ""
                )}
              </span>
              <span className={st === "next" ? "text-[#16201B]/55" : "font-medium"}>{t}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* Step 4: live, with a regular report */
export function StepLiveVisual() {
  const bars = [38, 52, 47, 64, 58, 72, 80];
  return (
    <div className={`${stage} bg-[#D9E8DE]`}>
      <div className={card}>
        <div className="flex items-center justify-between">
          <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--brand-deep)]">
            Your report
          </div>
          <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--brand-deep)]">
            <span className="h-2 w-2 rounded-full bg-[var(--brand)]" /> Live
          </span>
        </div>
        <div className="mt-1.5 text-[18px] font-semibold">Chats answered this week</div>
        <div className="mt-5 flex h-28 items-end gap-2">
          {bars.map((h, k) => (
            <span
              key={k}
              className={`flex-1 rounded-t-md ${k === bars.length - 1 ? "bg-[var(--brand)]" : "bg-[#E6F2EA]"}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="mt-2 flex justify-between text-[10px] text-[#16201B]/50">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
            <span key={d} className="flex-1 text-center">
              {d}
            </span>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-black/5 pt-4 text-[12px]">
          <div>
            <div className="text-[#16201B]/60">Fixes and changes</div>
            <div className="mt-0.5 font-semibold">Handled by ZOUM</div>
          </div>
          <div>
            <div className="text-[#16201B]/60">Next report</div>
            <div className="mt-0.5 font-semibold">Sent to your inbox</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* L&D: a corporate training plan for a client's team */
export function TrainingVisual() {
  const modules = [
    ["Spoken English and communication", "done"],
    ["Soft skills for customer-facing staff", "done"],
    ["Leadership readiness for team leads", "now"],
    ["Digital and AI skills at work", "next"],
  ] as const;
  return (
    <div className={`${stage} bg-[#E6F2EA]`}>
      <div className="w-full max-w-[420px] rounded-[22px] bg-white p-5 text-[#16201B] shadow-[0_30px_60px_-30px_rgba(7,59,34,0.35)] ring-1 ring-black/5">
        <div className="flex items-center justify-between">
          <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--brand-deep)]">
            Training plan
          </div>
          <span className="rounded-full bg-[#EEF1EC] px-2.5 py-1 text-[11px] font-semibold">
            On-site or online
          </span>
        </div>
        <div className="mt-1.5 text-[18px] font-semibold">Your team's programme</div>
        <ol className="mt-4 space-y-3">
          {modules.map(([t, st], k) => (
            <li key={t} className="flex items-center gap-3 text-[13px]">
              <span
                className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-bold ${
                  st === "done"
                    ? "bg-[var(--brand)] text-[var(--brand-forest)]"
                    : st === "now"
                      ? "bg-[var(--brand-forest)] text-white"
                      : "border-2 border-dashed border-[#16201B]/25 text-[#16201B]/50"
                }`}
              >
                {st === "done" ? "✓" : k + 1}
              </span>
              <span className={st === "next" ? "text-[#16201B]/55" : "font-medium"}>{t}</span>
            </li>
          ))}
        </ol>
        <div className="mt-4 flex items-center gap-2 border-t border-black/5 pt-4 text-[12px] text-[#16201B]/70">
          <span className="h-2 w-2 rounded-full bg-[var(--brand)]" />
          Live sessions with practice, then a review with your managers
        </div>
      </div>
    </div>
  );
}
