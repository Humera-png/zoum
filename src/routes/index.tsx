import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion";
import { useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Download } from "lucide-react";
import { JobSeekerForm } from "@/components/JobSeekerForm";
import { HireTalentModal } from "@/components/HireTalentModal";
import { courses } from "@/data/courses";
import { HeroCollage } from "@/components/home/HeroCollage";
import {
  ZaiVisual,
  WebVisual,
  SocialVisual,
  BpoVisual,
  JobsVisual,
  TrainingVisual,
  StepCallVisual,
  StepPlanVisual,
  StepBuildVisual,
  StepLiveVisual,
} from "@/components/home/WorkVisuals";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ZOUM Consultancy: AI, IT, BPO & Careers | India & Worldwide" },
      {
        name: "description",
        content:
          "AI automation, software, websites, marketing and BPO outsourcing for businesses worldwide, plus career courses and 700+ job placements from Jaipur and Ahmedabad.",
      },
      {
        name: "keywords",
        content:
          "AI automation agency, AI agents development, software development company India, offshore BPO services, website development company, social media marketing agency, business consultancy, recruitment agency Jaipur, job placement Ahmedabad",
      },
      {
        property: "og:title",
        content: "ZOUM Consultancy | AI, IT, BPO & Business Services | India & Worldwide",
      },
      {
        property: "og:description",
        content:
          "AI automation, AI agents, software, websites and BPO outsourcing for businesses worldwide, plus career courses and job placement in India.",
      },
    ],
    links: [{ rel: "canonical", href: "https://zoumconsultancy.com" }],
  }),
  component: Index,
});

/* ZOUM homepage. Kind: service (people are hired). One idea per screen:
   hero, business services (hover swaps the photo), how a project runs (pinned
   chapters), careers band, statement + figures (words light up on scroll),
   FAQ, apply form. Business services show ZOUM's own work as live UI;
   photos marked stand-in are stock until a real team shoot. */

const EASE = [0.16, 1, 0.3, 1] as const;

// stand-in photographs from Pexels (free licence), until ZOUM's own team shoot
const COURSE_PHOTO: Record<string, string> = {
  "bpo-career-masterclass": "/assets/photos/course-bpo.jpg",
  "it-career-masterclass": "/assets/photos/course-it.jpg",
  "hr-course": "/assets/photos/course-hr.jpg",
};

/* ---------- small shared pieces ---------- */

function Btn({
  href,
  children,
  tone = "solid",
}: {
  href: string;
  children: React.ReactNode;
  tone?: "solid" | "line" | "light";
}) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2";
  const tones = {
    solid: "bg-[var(--brand)] text-[var(--brand-forest)] hover:bg-[#2bd877]",
    line: "border border-foreground/20 text-foreground hover:border-foreground/50 bg-transparent",
    light: "bg-white text-[var(--brand-forest)] hover:bg-white/90",
  };
  return (
    <a href={href} className={`${base} ${tones[tone]}`}>
      {children}
      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

/* ---------- 1. hero ---------- */

function Hero() {
  const reduce = useReducedMotion();
  const lines = ["AI automation, websites", "and BPO for businesses.", "Jobs for freshers."];
  return (
    <section
      id="home"
      className="relative px-4 sm:px-6 lg:px-10 pt-28 lg:pt-32 pb-8 lg:pb-10 lg:h-[100svh] lg:min-h-[680px] lg:max-h-[1000px]"
    >
      <div className="mx-auto max-w-[1360px] h-full grid lg:grid-cols-[1.05fr_1fr] gap-8 lg:gap-14">
        <div className="flex flex-col justify-center lg:pb-10">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="t-label"
          >
            Since 2020 · 700+ placements · Jaipur, Ahmedabad and worldwide
          </motion.p>
          <h1 className="mt-6 t-display !text-[clamp(2.3rem,1.2rem+4.4vw,3.4rem)] lg:!text-[clamp(3rem,0.4rem+3.7vw,4.9rem)]">
            {lines.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className={`block ${i === 2 ? "italic text-[var(--brand-deep)]" : ""}`}
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.09, ease: EASE }}
                >
                  {l}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
            className="mt-7 max-w-[34rem] t-lead"
          >
            We build AI chatbots, automations, software and websites, run your calls and chat
            support, and train freshers for their first job, with placement assistance.
          </motion.p>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
            className="mt-8 flex flex-col sm:flex-row gap-3"
          >
            <Btn href="/contact">Book a free consultation</Btn>
            <Btn href="#careers" tone="line">
              Find a course or job
            </Btn>
          </motion.div>
          <motion.a
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65, ease: EASE }}
            href="/zoum-portfolio.pdf"
            download="ZOUM Consultancy Portfolio 2026.pdf"
            className="link-draw mt-5 inline-flex w-fit items-center gap-1.5 text-[15px] font-semibold"
          >
            <Download className="h-4 w-4" aria-hidden />
            Download our portfolio (PDF)
          </motion.a>
        </div>

        <motion.div
          initial={reduce ? false : { clipPath: "inset(10% 6% 10% 6% round 28px)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0% round 28px)" }}
          transition={{ duration: 1.1, delay: 0.1, ease: EASE }}
          className="relative aspect-[600/680] max-h-[78svh] lg:aspect-auto lg:max-h-none lg:h-full"
        >
          <HeroCollage />
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- 2. business services: hover a row, the work on the right changes ---------- */

const services = [
  {
    title: "Find a job, with placement assistance",
    body: "For job seekers in Jaipur, Ahmedabad and online: we review your profile, prepare you for interviews and match you with openings.",
    to: "/services/career" as const,
    Visual: JobsVisual,
  },
  {
    title: "L&D: training for your team",
    body: "Spoken English, soft skills, leadership and digital and AI skills, run as live sessions on-site or online.",
    to: "/services/talent-development" as const,
    Visual: TrainingVisual,
  },
  {
    title: "Websites and SEO",
    body: "Fast websites built to rank on Google and Google Maps and to turn visits into enquiries.",
    to: "/services/website-development" as const,
    Visual: WebVisual,
  },
  {
    title: "AI and IT: automation and software",
    body: "WhatsApp and website chatbots, AI agents, n8n workflows, custom software and mobile apps.",
    to: "/services/ai-automation" as const,
    Visual: ZaiVisual,
  },
  {
    title: "Social media marketing",
    body: "Content, page management and paid campaigns on Instagram, Facebook and LinkedIn.",
    to: "/services/social-media-marketing" as const,
    Visual: SocialVisual,
  },
  {
    title: "BPO: calls, chat, email, back office",
    body: "Telecalling, customer support and data work run by our team, with regular reports.",
    to: "/services/bpo-operations" as const,
    Visual: BpoVisual,
  },
];

function Services() {
  const [active, setActive] = useState(0);
  const [hireOpen, setHireOpen] = useState(false);
  return (
    <section id="services" className="relative px-4 sm:px-6 lg:px-10 py-24 lg:py-32">
      <div className="mx-auto max-w-[1360px] grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16">
        <div>
          <p className="t-label">For businesses worldwide and job seekers in India</p>
          <h2 className="mt-5 t-h2">What we build, run and find for you</h2>
          <ul className="mt-10 border-t border-foreground/10">
            {services.map((s, i) => (
              <li key={s.to} className="border-b border-foreground/10">
                <Link
                  to={s.to}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group grid grid-cols-[2.25rem_1fr_auto] items-start gap-x-3 py-5 md:py-6"
                >
                  <span className="pt-1.5 text-sm tabular-nums text-muted-foreground">
                    0{i + 1}
                  </span>
                  <span>
                    <span
                      className={`block t-h3 md:!text-[2rem] transition-colors duration-300 ${
                        active === i
                          ? "text-foreground"
                          : "text-foreground/45 max-lg:text-foreground"
                      } group-hover:text-foreground`}
                    >
                      {s.title}
                    </span>
                    <span
                      className={`grid transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
                        active === i
                          ? "grid-rows-[1fr] opacity-100"
                          : "max-lg:grid-rows-[1fr] lg:grid-rows-[0fr] lg:opacity-0"
                      }`}
                    >
                      <span className="overflow-hidden">
                        <span className="block pt-2 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                          {s.body}
                        </span>
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    className={`mt-2 h-6 w-6 transition duration-300 ${
                      active === i
                        ? "text-[var(--brand-deep)] translate-x-0.5 -translate-y-0.5"
                        : "text-foreground/25"
                    }`}
                  />
                  <span className="lg:hidden col-span-3 relative mt-5 block aspect-[4/5] sm:aspect-[4/3] overflow-hidden rounded-[22px]">
                    <s.Visual />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Btn href="/contact">Book a free consultation</Btn>
            <button
              type="button"
              onClick={() => setHireOpen(true)}
              className="link-draw text-[15px] font-semibold"
            >
              Hiring staff? Tell us the role
            </button>
            <a
              href="/zoum-portfolio.pdf"
              download="ZOUM Consultancy Portfolio 2026.pdf"
              className="link-draw inline-flex items-center gap-1.5 text-[15px] font-semibold"
            >
              <Download className="h-4 w-4" aria-hidden />
              Download our portfolio (PDF)
            </a>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="sticky top-28 aspect-[4/4.6] overflow-hidden rounded-[28px]">
            {services.map((s, i) => (
              <div
                key={s.to}
                aria-hidden
                className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${
                  active === i
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-[1.04] pointer-events-none"
                }`}
              >
                <s.Visual />
              </div>
            ))}
          </div>
        </div>
      </div>
      <HireTalentModal open={hireOpen} onClose={() => setHireOpen(false)} />
    </section>
  );
}

/* ---------- 3. how a project runs: pinned chapters ---------- */

const steps = [
  {
    name: "A free call",
    desc: "You tell us the job: a chatbot, an app, a support desk. We ask about your tools, team and timeline.",
    Visual: StepCallVisual,
  },
  {
    name: "A written plan and quote",
    desc: "You get the scope, the steps and a fixed quote in writing before any work starts.",
    Visual: StepPlanVisual,
  },
  {
    name: "We build and test",
    desc: "Our team builds it, tests it with your real data, and shows you each stage as it's ready.",
    Visual: StepBuildVisual,
  },
  {
    name: "Live, with reports",
    desc: "It goes live, and we keep it running: fixes, changes and a regular report on what it did.",
    Visual: StepLiveVisual,
  },
];

function StepText({ i, active }: { i: number; active: boolean }) {
  const s = steps[i];
  return (
    <div className={`transition-opacity duration-500 ${active ? "opacity-100" : "opacity-35"}`}>
      <div className="t-label tabular-nums">Step {i + 1}</div>
      <h3 className="mt-2 t-h3">{s.name}</h3>
      <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted-foreground">{s.desc}</p>
    </div>
  );
}

function HowItRuns() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [i, setI] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setI(Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length)))),
  );
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="how-it-works" className="relative bg-[#EEF1EC]">
      {/* desktop: the picture stays while the steps change */}
      <div ref={ref} className={`relative hidden lg:block ${reduce ? "" : "h-[320vh]"}`}>
        <div className={`${reduce ? "" : "sticky top-0 h-[100svh]"} px-10 py-24`}>
          <div className="mx-auto max-w-[1360px] h-full grid grid-cols-[1fr_1.05fr] gap-16 items-center">
            <div className="relative h-full max-h-[720px] overflow-hidden rounded-[28px]">
              {steps.map((s, k) => (
                <div
                  key={s.name}
                  aria-hidden
                  className={`absolute inset-0 transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] ${
                    k === i ? "opacity-100 scale-100" : "opacity-0 scale-[1.04]"
                  }`}
                >
                  <s.Visual />
                </div>
              ))}
            </div>
            <div>
              <p className="t-label">For businesses</p>
              <h2 className="mt-5 t-h2">How a project runs</h2>
              <div className="mt-10 grid grid-cols-[3px_1fr] gap-8">
                <div className="relative rounded-full bg-foreground/10 overflow-hidden">
                  <motion.div
                    style={{ scaleY: bar }}
                    className="absolute inset-0 origin-top bg-[var(--brand-deep)]"
                  />
                </div>
                <div className="space-y-7">
                  {steps.map((_, k) => (
                    <StepText key={k} i={k} active={reduce ? true : k === i} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* phone and tablet: the steps as a list, each with its picture */}
      <div className="lg:hidden px-4 sm:px-6 py-20">
        <p className="t-label">For businesses</p>
        <h2 className="mt-5 t-h2">How a project runs</h2>
        <ol className="mt-10 space-y-12">
          {steps.map((s, k) => (
            <li key={s.name}>
              <div
                aria-hidden
                className="relative aspect-[4/5] sm:aspect-[3/2] overflow-hidden rounded-[22px]"
              >
                <s.Visual />
              </div>
              <div className="mt-4">
                <StepText i={k} active />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 4. careers band ---------- */

const careerCourseIds = ["bpo-career-masterclass", "it-career-masterclass", "hr-course"];
const careerCourses = careerCourseIds
  .map((id) => courses.find((c) => c.id === id))
  .filter((c): c is (typeof courses)[number] => Boolean(c));

function Careers() {
  return (
    <section
      id="careers"
      className="relative bg-[var(--brand-forest)] text-white px-4 sm:px-6 lg:px-10 py-24 lg:py-32 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16 items-end">
          <div>
            <p className="t-label !text-[var(--brand)]">
              For freshers and job seekers · Jaipur, Ahmedabad, online
            </p>
            <h2 className="mt-5 t-h2">Courses for your first job, then placement assistance</h2>
          </div>
          <div>
            <p className="t-lead max-w-lg">
              Learn BPO, IT, HR, consultancy or AI with live classes. Then we review your profile,
              prepare you for interviews and match you with openings.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Btn href="/services/talent-development" tone="light">
                See all courses
              </Btn>
              <a
                href="#apply"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-[15px] font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:border-white/70 active:scale-[0.98]"
              >
                Apply for a job
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 grid sm:grid-cols-3 gap-6 lg:gap-8">
          {careerCourses.map((c) => (
            <Link
              key={c.id}
              to="/courses/$courseId"
              params={{ courseId: c.id }}
              className="group block transition-transform duration-300 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-[22px] bg-white/10">
                <img
                  src={COURSE_PHOTO[c.id] ?? c.image}
                  alt=""
                  data-source="stand-in"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-5 t-h3">{c.title}</h3>
              <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-[var(--brand)]">
                View course
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. statement: words light up as it scrolls through ---------- */

function Word({
  w,
  range,
  progress,
}: {
  w: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.25em]">
      {w}
    </motion.span>
  );
}

const statement =
  "One team builds your software, answers your customers and finds your next hire, so you deal with one company instead of five.";

const reasons = [
  ["A reply within 24 hours", "You hear back within a working day with a clear next step."],
  [
    "People who have done the work",
    "Our team has worked in the roles and industries we advise on.",
  ],
  [
    "Screened candidates only",
    "Every candidate is interviewed and assessed before you see a profile.",
  ],
];

function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = statement.split(" ");
  return (
    <section id="about" className="relative px-4 sm:px-6 lg:px-10 py-24 lg:py-36">
      <div className="mx-auto max-w-[1360px]">
        <h2 className="t-label">Why ZOUM</h2>
        <p ref={ref} className="mt-8 max-w-5xl t-h2 !leading-[1.08]">
          {reduce
            ? statement
            : words.map((w, k) => (
                <Word
                  key={k}
                  w={w}
                  progress={scrollYProgress}
                  range={[k / words.length, (k + 1) / words.length]}
                />
              ))}
        </p>

        <div className="mt-16 lg:mt-24 grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20">
          <dl className="grid grid-cols-3 gap-6">
            {[
              ["Since", "2020"],
              ["Placements", "700+"],
              ["Companies", "100+"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="t-label !text-foreground/60">{k}</dt>
                <dd className="mt-3 font-display text-5xl md:text-6xl font-medium tracking-[-0.02em] tabular-nums">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
          <ul className="grid sm:grid-cols-3 gap-8">
            {reasons.map(([t, d]) => (
              <li key={t}>
                <h3 className="font-display text-xl font-medium leading-snug tracking-[-0.01em]">
                  {t}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </li>
            ))}
          </ul>
        </div>
        <Link
          to="/about"
          className="link-draw mt-12 inline-flex items-center gap-1.5 text-[15px] font-semibold"
        >
          Meet the team and advisory board <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

/* ---------- 6. FAQ ---------- */

const faqs = [
  {
    q: "What services does ZOUM Consultancy offer?",
    a: "ZOUM Consultancy offers recruitment and job placement, AI automation and AI agents, website and software development, talent and skills development, social media marketing, business consultancy, and business process outsourcing (BPO).",
  },
  {
    q: "Is ZOUM a recruitment agency, an IT company, or a consultancy?",
    a: "ZOUM is a consultancy. Recruitment and IT are two of our service lines, alongside business consultancy, BPO, website & social media, and L&D, all run by the same team. Businesses can hire us for staffing, technical work like websites, software, or AI automation, or broader strategy and operations, under one roof.",
  },
  {
    q: "Does ZOUM work with businesses outside India?",
    a: "Yes. Our business services (AI automation, AI agents, custom software, mobile apps, websites and SEO, social media marketing, business consultancy) and BPO outsourcing are delivered remotely to clients worldwide, including the US, the UK, Europe, the Middle East and Australia. We schedule calls in your working hours.",
  },
  {
    q: "Does ZOUM help with job placement outside Jaipur?",
    a: "Yes. ZOUM's head office is in Jaipur, with a branch office in Ahmedabad, and we place candidates across India. Our career courses run in Jaipur, Ahmedabad and online.",
  },
  {
    q: "What is AI automation and how does it help my business?",
    a: "AI automation means using AI tools and software to take over repetitive work, like data entry, replying to customers, or reporting, so your team spends time on work that actually grows the business instead of busywork.",
  },
  {
    q: "What are AI agents?",
    a: "AI agents are software programs that can carry out multi-step tasks on their own, such as answering customer questions, processing requests, or handling routine workflows, without a person doing each step manually.",
  },
  {
    q: "How much does it cost to build a website or software with ZOUM?",
    a: "Cost depends on scope, a marketing website is a smaller project than a custom software platform. Share what you need through the contact form and we'll give you a clear quote.",
  },
  {
    q: "Does ZOUM offer training or skills development?",
    a: "Yes. We run corporate training for companies (communication and spoken English, soft skills, leadership readiness, digital and AI skills) and job-ready career courses for individuals in BPO, IT, consultancy and AI.",
  },
  {
    q: "Can ZOUM manage our social media?",
    a: "Yes. We plan and create content, manage your pages, and run paid campaigns on Instagram, Facebook and LinkedIn, with monthly reports focused on real leads, not just likes.",
  },
  {
    q: "What does ZOUM's business consultancy service cover?",
    a: "Strategy, marketing, and the website behind it, run by one team instead of three separate vendors who don't talk to each other.",
  },
  {
    q: "What is business process outsourcing (BPO) and does ZOUM offer it?",
    a: "BPO means handing a business process to an outside team that runs it for you. ZOUM offers outbound calling and telecalling, chat and email support, and back-office and data work, and also recruits team leaders and international process staff for BPO companies.",
  },
];

function FAQ() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section id="faq" className="relative bg-[#EEF1EC] px-4 sm:px-6 lg:px-10 py-24 lg:py-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="mx-auto max-w-[1360px] grid lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-20">
        <div>
          <p className="t-label">FAQ</p>
          <h2 className="mt-5 t-h2">Questions people ask us</h2>
          <p className="mt-5 max-w-sm text-muted-foreground">
            Something else? Ask ZAI, our assistant, or{" "}
            <Link to="/contact" className="link-draw font-semibold text-foreground">
              write to us
            </Link>
            .
          </p>
        </div>
        <div className="border-t border-foreground/10">
          {faqs.map((f) => (
            <details key={f.q} className="faq group border-b border-foreground/10">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-[17px] md:text-lg font-semibold leading-snug">
                {f.q}
                <span
                  aria-hidden
                  className="relative mt-2 h-3.5 w-3.5 shrink-0 before:absolute before:inset-x-0 before:top-1/2 before:h-[1.5px] before:-translate-y-1/2 before:bg-current after:absolute after:inset-y-0 after:left-1/2 after:w-[1.5px] after:-translate-x-1/2 after:bg-current after:transition-transform after:duration-300 group-open:after:scale-y-0"
                />
              </summary>
              <p className="pb-6 pr-10 text-[15px] leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 7. apply ---------- */

function Apply() {
  return (
    <section id="apply" className="relative px-4 sm:px-6 lg:px-10 py-24 lg:py-32 scroll-mt-20">
      <span id="contact" className="absolute -top-20" aria-hidden />
      <div className="mx-auto max-w-[1360px] grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20">
        <div>
          <p className="t-label">For job seekers</p>
          <h2 className="mt-5 t-h2">Apply for a job</h2>
          <p className="mt-6 max-w-md t-lead">
            Send your details once. We read every profile and reply within 24 hours, Monday to
            Friday, with your next step.
          </p>
          <ol className="mt-10 space-y-5 max-w-md">
            {[
              ["Send your profile", "About two minutes, with your CV if you have one."],
              ["We review it", "We look at your skills, the roles you want and your city."],
              ["Matching and interviews", "We share openings that fit and prepare you for them."],
            ].map(([t, d], k) => (
              <li key={t} className="grid grid-cols-[2rem_1fr] gap-3">
                <span className="font-display text-lg text-[var(--brand-deep)] tabular-nums">
                  {k + 1}
                </span>
                <span>
                  <span className="block font-semibold">{t}</span>
                  <span className="block text-sm text-muted-foreground mt-0.5">{d}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-sm text-muted-foreground">
            Head office in Jaipur, branch in Ahmedabad, openings across India.
          </p>
        </div>
        <JobSeekerForm />
      </div>
    </section>
  );
}

function Index() {
  return (
    <main className="relative overflow-x-clip">
      <Hero />
      <Services />
      <HowItRuns />
      <Careers />
      <Statement />
      <FAQ />
      <Apply />
    </main>
  );
}
