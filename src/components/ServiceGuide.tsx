import { MapPin } from "lucide-react";
import { Section } from "@/routes/services.business";

export type Faq = { q: string; a: string };

/** FAQ list plus FAQPage structured data, so Google can show the answers in results. */
export function FaqSection({
  faqs,
  id = "faq",
  title = "Common Questions",
}: {
  faqs: Faq[];
  id?: string;
  title?: string;
}) {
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
    <Section id={id} title={title} kicker="/ faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="border-t border-border">
        {faqs.map((f) => (
          <div key={f.q} className="py-6 border-b border-border">
            <h3 className="font-display text-lg">{f.q}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-3xl">{f.a}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function AudienceSection({
  audiences,
  title = "Who It's For",
}: {
  audiences: { name: string; desc: string }[];
  title?: string;
}) {
  return (
    <Section id="who-its-for" title={title} kicker="/ who we help">
      <div className="grid md:grid-cols-3 gap-8">
        {audiences.map((a) => (
          <div key={a.name} className="border-t-2 border-foreground pt-5">
            <h3 className="font-display text-lg">{a.name}</h3>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{a.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function StepsSection({
  steps,
  id = "process",
  title = "How It Works",
}: {
  steps: { name: string; desc: string }[];
  id?: string;
  title?: string;
}) {
  return (
    <Section id={id} title={title} kicker="/ step by step">
      <ol className="border-t border-border">
        {steps.map((s, i) => (
          <li key={s.name} className="py-6 border-b border-border flex gap-6">
            <span className="font-display text-2xl text-muted-foreground leading-none shrink-0 w-8 tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="font-display text-lg">{s.name}</h3>
              <p className="text-sm text-muted-foreground mt-1 leading-relaxed max-w-2xl">
                {s.desc}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

const defaultPlaces = [
  { name: "Jaipur", desc: "Our headquarters. Meet us in person." },
  { name: "Ahmedabad", desc: "Candidates, students, and businesses across Ahmedabad." },
  { name: "Across India", desc: "Remote and online for every other city." },
];

export function CitiesSection({
  intro,
  places = defaultPlaces,
}: {
  intro: string;
  places?: { name: string; desc: string }[];
}) {
  return (
    <Section id="where-we-work" title="Where We Work" kicker="/ cities">
      <p className="text-muted-foreground max-w-2xl -mt-4 mb-8">{intro}</p>
      <div className="grid sm:grid-cols-3 gap-8">
        {places.map((p) => (
          <div key={p.name} className="border-t-2 border-foreground pt-5">
            <h3 className="font-display text-lg inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-lime" /> {p.name}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">{p.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
