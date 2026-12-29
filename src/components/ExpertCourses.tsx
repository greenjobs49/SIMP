import { useState } from "react";
import { Star, UserRound, Users } from "lucide-react";

// Replace image with a portrait URL when real expert photos are available.
export const expertCourses = [
  { course: "Solar Business Training", expert: "Expert 1", rating: 4.8, batches: 24, image: "" },
  { course: "MW Solar Training", expert: "Expert 2", rating: 4.7, batches: 18, image: "" },
  { course: "BESS Training", expert: "Expert 3", rating: 4.9, batches: 12, image: "" },
  { course: "Practical Solar Training", expert: "Expert 4", rating: 4.8, batches: 40, image: "" },
  { course: "Rooftop Solar Design", expert: "Expert 5", rating: 4.6, batches: 22, image: "" },
  { course: "PVsyst Simulation", expert: "Expert 6", rating: 4.7, batches: 16, image: "" },
  { course: "Solar O&M Training", expert: "Expert 7", rating: 4.8, batches: 14, image: "" },
  { course: "Solar Project Management", expert: "Expert 8", rating: 4.6, batches: 10, image: "" },
  {
    course: "Off-Grid and Hybrid Systems",
    expert: "Expert 9",
    rating: 4.7,
    batches: 15,
    image: "",
  },
  { course: "Solar Sales and Proposals", expert: "Expert 10", rating: 4.9, batches: 20, image: "" },
];

type ExpertCourse = (typeof expertCourses)[number];

function ExpertPortrait({ course }: { course: ExpertCourse }) {
  if (course.image) {
    return (
      <img
        src={course.image}
        alt={`${course.expert}, ${course.course} instructor`}
        width={270}
        height={292}
        loading="lazy"
        className="h-full w-full object-cover object-[50%_20%]"
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`Portrait placeholder for ${course.expert}`}
      className="expert-course-placeholder"
    >
      <UserRound size={88} strokeWidth={1.1} aria-hidden="true" />
      <span className="text-xs font-bold">Expert photo</span>
    </div>
  );
}

function CourseGroup({ duplicate }: { duplicate: boolean }) {
  return (
    <ul
      className={`expert-courses-group ${duplicate ? "expert-courses-duplicate" : ""}`}
      aria-hidden={duplicate}
      data-testid={duplicate ? undefined : "expert-courses-group"}
    >
      {expertCourses.map((course, index) => (
        <li
          key={course.course}
          className="expert-course-card"
          data-testid={duplicate ? undefined : `expert-course-${index}`}
        >
          <div className="expert-course-main">
            <div className="expert-course-photo">
              <ExpertPortrait course={course} />
            </div>
            <div className="expert-course-gradient" aria-hidden="true" />
            <div className="expert-course-copy">
              <h3>{course.course}</h3>
              <p>{course.expert}</p>
            </div>
          </div>
          <div className="expert-course-meta">
            <span aria-label={`${course.rating} out of 5 stars`}>
              <Star className="text-sun" size={15} fill="currentColor" aria-hidden="true" />
              <span>{course.rating.toFixed(1)}</span>
            </span>
            <span aria-label={`${course.batches} batches taught`}>
              <Users size={15} aria-hidden="true" />
              <span>{course.batches} batches</span>
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ExpertCourses() {
  const [touchPaused, setTouchPaused] = useState(false);

  return (
    <section
      id="expert-courses"
      aria-labelledby="expert-courses-heading"
      className="expert-courses scroll-mt-20"
      data-touch-paused={touchPaused}
    >
      <header id="training" className="scroll-mt-20 px-4 text-center">
        <h2
          id="expert-courses-heading"
          className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight"
        >
          <span className="text-sun-deep">Expert</span>{" "}
          <span className="text-primary">Solar Courses</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground sm:text-lg">
          Industry-focused solar training programmes, taught by leading experts
        </p>
      </header>
      <div
        className="expert-courses-viewport mt-10"
        data-testid="expert-courses-viewport"
        onTouchStart={() => setTouchPaused(true)}
        onTouchEnd={() => setTouchPaused(false)}
        onTouchCancel={() => setTouchPaused(false)}
      >
        <div className="expert-courses-track" data-testid="expert-courses-track">
          <CourseGroup duplicate={false} />
          <CourseGroup duplicate />
        </div>
      </div>
    </section>
  );
}
