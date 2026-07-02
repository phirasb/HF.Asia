import Link from "next/link";
import GradientTile from "./GradientTile";
import type { Course } from "@/data/courses";

export default function CourseCard({ course }: { course: Course }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm transition-shadow hover:shadow-lg">
      <GradientTile gradient={course.gradient} className="h-36 w-full" label={course.level} />
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-navy/50">
          <span>{course.duration}</span>
          <span className="text-lg font-bold text-magenta">{course.price}</span>
        </div>
        <h3 className="font-display text-lg font-bold text-navy">{course.title}</h3>
        <p className="text-sm text-navy/70">{course.summary}</p>
        <ul className="mt-2 flex flex-col gap-1.5 border-t border-navy/10 pt-3 text-sm text-navy/80">
          {course.curriculum.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
              {item}
            </li>
          ))}
        </ul>
        <Link
          href={`/booking?type=course&slug=${course.slug}`}
          className="mt-3 inline-flex items-center justify-center rounded-full sunset-gradient px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
        >
          Book This Course
        </Link>
      </div>
    </div>
  );
}
