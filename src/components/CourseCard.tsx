import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Course } from "@/data/courses";
import { CATEGORY_META } from "@/lib/courseCategory";
import { offerPrice, inr, OFFER_NAME } from "@/lib/offer";

// Plain course item: photo, then text on the page background. No glass box,
// no pill over the photo, so a grid of seven doesn't read as a wall of cards.
export function CourseCard({ course }: { course: Course }) {
  const { label } = CATEGORY_META[course.category];
  const offer = offerPrice(course.id);

  return (
    <Link
      id={course.id}
      to="/courses/$courseId"
      params={{ courseId: course.id }}
      className="group flex flex-col h-full scroll-mt-32"
    >
      <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-muted">
        <img
          src={course.image}
          alt={course.title}
          loading="lazy"
          style={{ objectPosition: course.imagePosition || "center" }}
          className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
        />
      </div>

      <div className="mt-4 text-xs text-muted-foreground">
        {label} · {course.duration}
      </div>
      <h3 className="mt-1.5 font-display text-xl leading-snug group-hover:text-lime transition-colors">
        {course.title}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2">
        {course.summary}
      </p>

      <div className="mt-3 flex items-center gap-3 text-sm mt-auto pt-3">
        {offer && (
          <span>
            <span className="font-semibold text-foreground">{inr(offer)}</span>{" "}
            <span className="text-muted-foreground line-through">{inr(course.priceInr)}</span>{" "}
            <span className="text-xs text-muted-foreground">{OFFER_NAME} offer</span>
          </span>
        )}
        <span className="inline-flex items-center gap-1 font-semibold text-lime">
          View course
          <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
