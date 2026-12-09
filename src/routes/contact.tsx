import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Download } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageBackdrop } from "@/components/PageBackdrop";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact ZOUM Consultancy | Free Strategy Call" },
      {
        name: "description",
        content:
          "Contact ZOUM Consultancy for a free strategy call about AI, software, your website, BPO, hiring or careers. Clients worldwide. We reply within 24 hours.",
      },
      { property: "og:title", content: "Contact ZOUM Consultancy | Book a Free Strategy Call" },
      {
        property: "og:description",
        content:
          "Reach out to ZOUM Consultancy. AI, software, BPO, social media, business strategy and career services, for clients worldwide. We respond within 24 hours.",
      },
    ],
    links: [{ rel: "canonical", href: "https://zoumconsultancy.com/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main className="pt-16 px-6 pb-16 md:pb-24 relative">
      <PageBackdrop />
      <div
        className="ambient-orb h-[500px] w-[500px] top-20 right-0"
        style={{ background: "rgba(31,203,107,0.22)" }}
      />
      <div className="max-w-7xl mx-auto relative z-10">
        <header className="pt-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm font-medium text-muted-foreground"
          >
            Contact ZOUM
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mt-4 font-display text-5xl md:text-7xl tracking-tight leading-[0.95]"
          >
            Tell us what you need.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-5 text-lg text-muted-foreground max-w-xl"
          >
            Tell us about your project, your hiring need or the course you want. ZOUM responds
            within 24 hours, Monday through Friday.
          </motion.p>
          <a
            href="/zoum-portfolio.pdf"
            download="ZOUM Consultancy Portfolio 2026.pdf"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-foreground/20 px-5 py-3 text-[15px] font-semibold transition duration-200 hover:-translate-y-0.5 hover:border-foreground/50 active:scale-[0.98]"
          >
            <Download className="h-4 w-4" aria-hidden />
            Download our portfolio (PDF, 2.3 MB)
          </a>
        </header>

        <div className="mt-10 md:mt-14 grid lg:grid-cols-2 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="space-y-4">
              <div className="glass rounded-3xl overflow-hidden border border-emerald-500/10">
                <img
                  src="/assets/Jaipur-2.jpg"
                  alt="Jaipur city skyline"
                  className="h-52 md:h-60 w-full object-cover object-center"
                />
                <div className="p-5 bg-white text-slate-950">
                  <div className="text-xs uppercase tracking-wider text-slate-500 mb-1">
                    One Office, Full Focus
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-slate-900">
                    ZOUM runs from its Jaipur headquarters, with a branch in Ahmedabad, combining
                    strategy, technology, social media and talent delivery under one team. We work
                    remotely with businesses worldwide and schedule calls in your working hours.
                  </p>
                </div>
              </div>

              {[
                { icon: MapPin, label: "Jaipur, India", sub: "Headquarters and operating office." },
                {
                  icon: Mail,
                  label: "contact@zoumconsultancy.com",
                  sub: "Inquiries answered within 24 hours.",
                },
                {
                  icon: Phone,
                  label: "+91 8306971791 · +91 7665521538",
                  sub: "Mon-Fri · 10am – 7pm IST.",
                },
              ].map((c, i) => (
                <div key={i} className="glass rounded-2xl p-4 flex items-start gap-4">
                  <div className="h-11 w-11 rounded-xl bg-lime grid place-items-center shrink-0 text-white">
                    <c.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">{c.label}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{c.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </main>
  );
}
