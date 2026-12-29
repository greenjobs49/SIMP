import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  CalendarDays,
  Clock3,
  FileCheck2,
  GraduationCap,
  MoveRight,
  Settings2,
  UsersRound,
  Zap,
} from "lucide-react";

// Replace each image path and registrationUrl when the real photos and links are ready.
export const upcomingCourses = [
  {
    type: "Course",
    title: "Grid-Connected Solar PV Design & Sizing",
    start: "15 Jan 2027",
    duration: "6 weeks",
    level: "Intermediate",
    seats: 120,
    registrationUrl: "#",
    image: "/upcoming/course-1.svg",
    imageAlt: "Placeholder image for Grid-Connected Solar PV Design & Sizing",
    benefits: [
      "Design grid-connected systems to industry standards",
      "Size modules, inverters and cables confidently",
      "Practise with PVsyst, AutoCAD and Excel",
      "Prepare layouts for real project proposals",
    ],
  },
  {
    type: "Course",
    title: "Practical Rooftop Solar Installation",
    start: "1 Feb 2027",
    duration: "4 weeks",
    level: "Beginner",
    seats: 40,
    registrationUrl: "#",
    image: "/upcoming/course-2.svg",
    imageAlt: "Placeholder image for Practical Rooftop Solar Installation",
    benefits: [
      "Install rooftop modules and mounting structures",
      "Follow safe electrical and site practices",
      "Complete wiring, testing and commissioning",
      "Troubleshoot common installation issues",
    ],
  },
  {
    type: "Course",
    title: "BESS Design Fundamentals",
    start: "15 Feb 2027",
    duration: "3 weeks",
    level: "Advanced",
    seats: 60,
    registrationUrl: "#",
    image: "/upcoming/course-3.svg",
    imageAlt: "Placeholder image for BESS Design Fundamentals",
    benefits: [
      "Understand battery technologies and architecture",
      "Size batteries, inverters and protection",
      "Evaluate safety, thermal and performance needs",
      "Plan residential and commercial BESS projects",
    ],
  },
  {
    type: "Event",
    title: "Solar Business Meet",
    start: "6 Mar 2027",
    duration: "1 day",
    level: "All levels",
    seats: 200,
    registrationUrl: "#",
    image: "/upcoming/event-4.svg",
    imageAlt: "Placeholder image for Solar Business Meet",
    benefits: [
      "Meet solar founders and industry professionals",
      "Learn practical pricing and sales strategies",
      "Explore partnerships and market opportunities",
      "Take away a ready-to-use business action plan",
    ],
  },
] as const;

const benefitIcons = [Zap, Settings2, FileCheck2, BriefcaseBusiness] as const;

export function UpcomingCourses() {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touched, setTouched] = useState(false);
  const touchStart = useRef<number | null>(null);
  const active = upcomingCourses[index] ?? upcomingCourses[0];

  useEffect(() => {
    setReady(true);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduced(media.matches);
      setPlaying(!media.matches);
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!playing || reduced || hovered || focused || touched) return;
    const timer = setInterval(
      () => setIndex((value) => (value + 1) % upcomingCourses.length),
      3000,
    );
    return () => clearInterval(timer);
  }, [playing, reduced, hovered, focused, touched]);

  function move(direction: number, stopAutoplay = true) {
    setIndex((value) => (value + direction + upcomingCourses.length) % upcomingCourses.length);
    if (stopAutoplay) setPlaying(false);
  }

  function showSlide(next: number) {
    setIndex(next);
    setPlaying(false);
  }

  return (
    <section aria-labelledby="upcoming-courses-heading" className="upcoming-events">
      <header className="px-4 text-center">
        <span className="upcoming-label">
          <CalendarDays size={17} aria-hidden="true" />
          Upcoming Courses &amp; Events
        </span>
        <h2
          id="upcoming-courses-heading"
          className="mt-5 text-[clamp(2rem,4.2vw,3.35rem)] font-extrabold tracking-tight"
        >
          Upcoming Solar{" "}
          <span className="text-sun-deep">
            Courses &amp; <span className="upcoming-events-word">Events</span>
          </span>
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-base text-muted-foreground sm:text-lg">
          Level up your solar skills with our next batch of expert-led courses and industry events.
        </p>
      </header>

      <div
        className="upcoming-stage"
        data-testid="upcoming-slider"
        data-ready={ready}
        data-playing={playing}
        data-index={index}
        role="region"
        aria-roledescription="carousel"
        aria-label="Upcoming courses and events"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            move(-1);
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            move(1);
          }
        }}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
        }}
      >
        <div
          className="upcoming-card"
          data-testid="upcoming-card"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onTouchStart={(event) => {
            setTouched(true);
            touchStart.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            const end = event.changedTouches[0]?.clientX;
            if (
              touchStart.current !== null &&
              end !== undefined &&
              Math.abs(end - touchStart.current) > 40
            ) {
              move(end < touchStart.current ? 1 : -1, false);
            }
            touchStart.current = null;
            setTouched(false);
          }}
          onTouchCancel={() => {
            touchStart.current = null;
            setTouched(false);
          }}
        >
          {upcomingCourses.map((item, slideIndex) => {
            const isActive = slideIndex === index;
            return (
              <article
                key={item.title}
                className={`upcoming-slide ${isActive ? "upcoming-slide-active" : ""}`}
                aria-hidden={!isActive}
                aria-label={`${slideIndex + 1} of ${upcomingCourses.length}`}
                aria-roledescription="slide"
                inert={isActive ? undefined : true}
              >
                <div className="upcoming-photo">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    width={640}
                    height={640}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="upcoming-badge">
                    {item.type === "Course" ? (
                      <GraduationCap size={20} aria-hidden="true" />
                    ) : (
                      <CalendarDays size={19} aria-hidden="true" />
                    )}
                    Upcoming {item.type}
                  </span>
                </div>

                <div className="upcoming-details">
                  <h3>{item.title}</h3>
                  <div className="upcoming-meta">
                    <span>
                      <CalendarDays size={18} aria-hidden="true" />
                      Starts {item.start}
                    </span>
                    <span>
                      <Clock3 size={18} aria-hidden="true" />
                      {item.duration}
                    </span>
                    <span>
                      <BarChart3 size={18} aria-hidden="true" />
                      {item.level}
                    </span>
                  </div>

                  <h4>What You&apos;ll Gain</h4>
                  <ul className="upcoming-benefits">
                    {item.benefits.map((benefit, benefitIndex) => {
                      const Icon = benefitIcons[benefitIndex] ?? Zap;
                      return (
                        <li key={benefit}>
                          <span className="upcoming-benefit-icon">
                            <Icon size={19} strokeWidth={2.2} aria-hidden="true" />
                          </span>
                          <span>{benefit}</span>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="upcoming-actions">
                    <a href={item.registrationUrl} className="upcoming-register">
                      Reserve Your Seat
                      <MoveRight size={20} aria-hidden="true" />
                    </a>
                    <span className="upcoming-seats">
                      <UsersRound size={20} aria-hidden="true" />
                      Total Seats: {item.seats}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="upcoming-arrow-controls">
          <button
            type="button"
            className="upcoming-arrow upcoming-arrow-previous"
            aria-label="Previous course or event"
            onClick={() => move(-1)}
          >
            <ArrowLeft size={22} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="upcoming-arrow upcoming-arrow-next"
            aria-label="Next course or event"
            onClick={() => move(1)}
          >
            <ArrowRight size={22} aria-hidden="true" />
          </button>
        </div>

        <div className="upcoming-dots" aria-label="Choose a course or event">
          {upcomingCourses.map((item, dotIndex) => (
            <button
              key={item.title}
              type="button"
              className={dotIndex === index ? "upcoming-dot upcoming-dot-active" : "upcoming-dot"}
              aria-label={`Show slide ${dotIndex + 1}: ${item.title}`}
              aria-current={dotIndex === index ? "true" : undefined}
              onClick={() => showSlide(dotIndex)}
            />
          ))}
        </div>
        <p className="sr-only" aria-live={playing ? "off" : "polite"}>
          Slide {index + 1} of {upcomingCourses.length}: {active.title}
        </p>
      </div>
    </section>
  );
}
