import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import CourseCard from "@/components/CourseCard";
import Button from "@/components/Button";
import { courses } from "@/data/courses";

export const metadata: Metadata = {
  title: "Paragliding Courses",
  description:
    "IPPI-certified paragliding courses from P1 beginner training to SIV safety clinics.",
};

const path = [
  { step: "P1/P2", label: "Learn to fly solo" },
  { step: "P3", label: "Airtime & cross-country basics" },
  { step: "SIV", label: "Safety & maneuver training" },
  { step: "Hike & Fly", label: "Lightweight & vol-biv conversion" },
];

export default function CoursePage() {
  return (
    <>
      <section className="bg-cream py-16">
        <Container>
          <SectionHeading
            eyebrow="Courses"
            title="Learn to fly, the right way"
            description="Our IPPI-certified instructors run small-group courses year-round from Chiang Mai, covering every stage from your first launch to advanced safety training."
          />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {path.map((item, idx) => (
              <div key={item.step} className="flex flex-col gap-2 rounded-2xl bg-white p-5 shadow-sm">
                <span className="font-display text-2xl font-extrabold sunset-text-gradient">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-display font-bold text-navy">{item.step}</span>
                <span className="text-xs text-navy/60">{item.label}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {courses.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container className="flex flex-col items-center gap-4 rounded-3xl bg-navy p-12 text-center text-white">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Not sure which course to take?</h2>
          <p className="max-w-xl text-white/80">
            Tell us your current experience and goals and we&apos;ll recommend the right course and dates.
          </p>
          <Button href="/contact" variant="secondary">
            Talk to an instructor
          </Button>
        </Container>
      </section>
    </>
  );
}
