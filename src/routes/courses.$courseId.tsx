import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Clock, ArrowUpRight, Check, Award, ShieldCheck } from "lucide-react";
import { courses, type Course } from "@/data/courses";
import { offerPrice, inr, OFFER_NAME, OFFER_ENDS_LABEL } from "@/lib/offer";
import { pageTitle, metaDescription } from "@/lib/seo";
import { FaqSection, type Faq } from "@/components/ServiceGuide";
import { posts } from "@/data/blog";

// Blog articles that link to this course, linked back from the course page so
// search engines see the course and its guides as one topic.
function RelatedGuides({ courseId }: { courseId: string }) {
  const related = posts.filter((p) =>
    p.body.some((b) => b.type === "links" && b.links.some((l) => l.to === `/courses/${courseId}`)),
  );
  if (related.length === 0) return null;
  return (
    <section className="mt-16 glass-strong rounded-3xl p-8">
      <div className="text-xs uppercase tracking-[0.3em] text-lime">/ guides</div>
      <h2 className="mt-3 font-display text-2xl">Related guides</h2>
      <ul className="mt-5 space-y-3">
        {related.map((p) => (
          <li key={p.slug}>
            <Link
              to="/blog/$slug"
              params={{ slug: p.slug }}
              className="inline-flex items-center gap-1.5 font-semibold text-lime hover:underline"
            >
              {p.title} <ArrowUpRight className="h-4 w-4" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Answer-first questions for search and AI answers. Shared facts only:
// format, enrollment, payment, the 12-day refund policy (see /terms) and
// the "placement assistance, not guaranteed" course term.
function courseFaqs(course: Course): Faq[] {
  return [
    {
      q: `Is the ${course.title} online or in person?`,
      a: "Both. Classes run in person at our Jaipur centre or online, individually or in small groups, so you can join from Ahmedabad or anywhere in India.",
    },
    {
      q: `How do I enroll in the ${course.title}?`,
      a: "Sign in or create a free account on this page, then pay securely online through Razorpay using a card, UPI or netbanking. Your enrollment is confirmed as soon as the payment goes through.",
    },
    {
      q: "Can I get a refund?",
      a: "Yes. You can request a refund within 12 days of your payment by emailing contact@zoumconsultancy.com or messaging us on WhatsApp. Approved refunds go back to your original payment method.",
    },
    {
      q: "Does the course guarantee a job?",
      a: "No course can honestly guarantee a job. We give placement assistance and guidance to students who put in the work, and ZOUM also works as a recruitment agency connecting candidates with employers in Jaipur, Ahmedabad and across India.",
    },
  ];
}
import { CATEGORY_META } from "@/lib/courseCategory";
import { PageBackdrop } from "@/components/PageBackdrop";
import { CourseEnrollPanel } from "@/components/CourseEnrollPanel";

export const Route = createFileRoute("/courses/$courseId")({
  head: ({ params }) => {
    const course = courses.find((c) => c.id === params.courseId);
    return {
      meta: [
        {
          title: course ? pageTitle(course.seoTitle ?? course.title) : "Course | ZOUM Consultancy",
        },
        course
          ? {
              name: "description",
              content: metaDescription(course.seoDescription ?? `${course.summary} Enroll online.`),
            }
          : { name: "robots", content: "noindex" },
      ],
      links: course
        ? [{ rel: "canonical", href: `https://zoumconsultancy.com/courses/${course.id}` }]
        : [],
    };
  },
  component: CourseDetailPage,
});

function CourseSchema({ course }: { course: Course }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.summary,
    url: `https://zoumconsultancy.com/courses/${course.id}`,
    provider: {
      "@type": "Organization",
      name: "ZOUM Consultancy",
      sameAs: "https://zoumconsultancy.com",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Blended",
      courseWorkload: course.duration,
      location: { "@type": "Place", name: "Jaipur, India / Online" },
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

function CourseDetailPage() {
  const { courseId } = Route.useParams();
  const course = courses.find((c) => c.id === courseId);
  const [openModule, setOpenModule] = useState(0);

  return (
    <main className="pt-32 px-6 pb-20 relative">
      <PageBackdrop />
      <div className="max-w-5xl mx-auto relative z-10">
        {!course ? (
          <div className="glass-strong rounded-3xl p-10 text-center">
            <h1 className="font-display text-3xl mb-3">This course isn't available anymore.</h1>
            <p className="text-muted-foreground">
              It may have been retired, or the link is out of date. Have a look at our current
              courses instead.
            </p>
            <Link
              to="/"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-lime hover:underline"
            >
              Back to homepage <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <>
            <CourseSchema course={course} />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="glass-strong rounded-3xl overflow-hidden"
            >
              <div className="relative aspect-[21/9]">
                <img
                  src={course.image}
                  alt={course.title}
                  style={{ objectPosition: course.imagePosition || "center" }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-transparent" />
              </div>
              <div className="p-8 md:p-10">
                <div className="text-xs uppercase tracking-[0.3em] text-lime mb-3">
                  / {CATEGORY_META[course.category].label}
                </div>
                <h1 className="font-display text-xl md:text-2xl tracking-tight">{course.title}</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  Live classes in Jaipur and online, for students in Ahmedabad and across India.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-lime" /> {course.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    {course.modules.length} modules
                  </span>
                </div>

                <h2 className="font-display text-xl mt-8 mb-3">About this course</h2>
                <p className="text-muted-foreground leading-relaxed">{course.summary}</p>

                <div className="mt-8 glass rounded-2xl p-6 flex items-start gap-4">
                  <div className="h-10 w-10 rounded-xl bg-lime/15 text-lime grid place-items-center shrink-0">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-display text-base">
                      Taught by people who've done the work
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                      Our instructors are working professionals with real, hands-on industry
                      experience, not people who only teach about it. That's the same standard ZOUM
                      holds itself to across every service we run.
                    </p>
                  </div>
                </div>

                {course.modules.length > 0 && (
                  <>
                    <h2 className="font-display text-xl mt-8 mb-3" id="modules">
                      Course modules
                    </h2>
                    <p className="text-sm text-muted-foreground mb-4">
                      Select a module to see what's covered and enroll.
                    </p>
                    <div
                      className={`grid grid-cols-1 gap-5 ${course.modules.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}
                    >
                      {course.modules.map((m, i) => {
                        const isSelected = openModule === i;
                        return (
                          <button
                            key={m.title}
                            type="button"
                            onClick={() => setOpenModule(i)}
                            aria-pressed={isSelected}
                            className={`group relative glass rounded-2xl overflow-hidden text-left transition ${isSelected ? "ring-2 ring-lime" : "hover:-translate-y-0.5"}`}
                          >
                            <div className="relative aspect-[4/3] overflow-hidden">
                              <img
                                src={course.image}
                                alt=""
                                loading="lazy"
                                style={{ objectPosition: course.imagePosition || "center" }}
                                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                              <div
                                className={`absolute top-3 left-3 h-9 w-9 rounded-full font-display text-sm grid place-items-center ${isSelected ? "bg-lime text-white" : "glass-strong text-foreground"}`}
                              >
                                {i + 1}
                              </div>
                            </div>
                            <div className="p-4">
                              <div className="text-base font-medium leading-snug">{m.title}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    <div className="glass-strong rounded-2xl p-6 md:p-7 mt-5">
                      <AnimatePresence mode="wait">
                        {course.modules[openModule] && (
                          <motion.div
                            key={openModule}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div className="text-xs uppercase tracking-wider text-lime mb-1.5">
                              Module {openModule + 1}
                            </div>
                            <div className="font-display text-lg mb-2">
                              {course.modules[openModule].title}
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {course.modules[openModule].description}
                            </p>

                            {course.pros && course.pros.length > 0 && (
                              <>
                                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mt-5 mb-2">
                                  Why this course
                                </div>
                                <ul className="space-y-2">
                                  {course.pros.map((p) => (
                                    <li
                                      key={p}
                                      className="flex items-start gap-2 text-sm text-muted-foreground"
                                    >
                                      <Check className="h-3.5 w-3.5 text-lime shrink-0 mt-0.5" />
                                      {p}
                                    </li>
                                  ))}
                                </ul>
                              </>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="mt-6 pt-6 border-t border-border">
                        {offerPrice(course.id) && (
                          <div
                            style={{ backgroundColor: "#0b0b0b", color: "#ffffff" }}
                            className="mb-6 max-w-md rounded-2xl p-4"
                          >
                            <div
                              className="text-[10px] uppercase tracking-[0.2em] font-bold"
                              style={{ color: "#1fcb6b" }}
                            >
                              {OFFER_NAME} offer · till {OFFER_ENDS_LABEL}
                            </div>
                            <div className="mt-1">
                              <span className="font-display text-2xl">
                                {inr(offerPrice(course.id)!)}
                              </span>{" "}
                              <span
                                className="text-sm line-through"
                                style={{ color: "rgba(255,255,255,0.55)" }}
                              >
                                {inr(course.priceInr)}
                              </span>
                            </div>
                          </div>
                        )}
                        <h3 className="font-display text-lg mb-1">Enroll in this course</h3>
                        <p className="text-sm text-muted-foreground mb-5">
                          Sign in (or create an account) to enroll and pay securely.
                        </p>
                        <div className="max-w-md">
                          <CourseEnrollPanel course={course} />
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {course.launchPlan && course.launchPlan.length > 0 && (
                  <section aria-labelledby="launch-plan" className="mt-10">
                    <h2 className="font-display text-xl mb-2" id="launch-plan">
                      Your {course.launchPlan.length}-day career launch plan
                    </h2>
                    <p className="text-sm text-muted-foreground mb-5 leading-relaxed max-w-2xl">
                      The live masterclass ends with your own plan: one task a day, about 30 to 45
                      minutes each, so the session turns into action. By the last day you're
                      interview-ready. Then the classes twice a week take you the rest of the way.
                    </p>
                    <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {course.launchPlan.map((d, i) => (
                        <li key={d.title} className="glass rounded-2xl p-4 flex gap-4">
                          <div className="shrink-0 text-center">
                            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                              Day
                            </div>
                            <div className="font-display text-2xl text-lime leading-none">
                              {i + 1}
                            </div>
                          </div>
                          <div>
                            <div className="font-medium leading-snug">{d.title}</div>
                            <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                              {d.task}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </section>
                )}

                {course.terms && course.terms.length > 0 && (
                  <>
                    <h2 className="font-display text-lg mt-8 mb-3 flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-lime" /> Terms & Conditions
                    </h2>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {course.terms.map((t) => (
                        <li key={t} className="flex items-start gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-lime mt-2 shrink-0" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </motion.div>
            <div className="mt-16">
              <FaqSection id="course-faq" title="Course Questions" faqs={courseFaqs(course)} />
            </div>
            <RelatedGuides courseId={course.id} />
          </>
        )}
      </div>
    </main>
  );
}
