import { Link } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import {
  Diamond,
  Factory,
  Lightbulb,
  UserRound,
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  Quote,
  Zap,
  Star,
  Users,
  BarChart3,
  BriefcaseBusiness,
  CalendarDays,
  Clock3,
  FileCheck2,
  GraduationCap,
  MoveRight,
  Settings2,
  UsersRound,
  Mic,
  Newspaper,
  Trophy,
  Building2,
  Leaf,
  Link2,
  Minus,
  Plus,
} from "lucide-react";
import { AdBanner } from "../components/AdBanner.jsx";
import { SecondAdBanner } from "../components/SecondAdBanner.jsx";
import heroAsset from "../assets/solar-hero-v2.webp";
import heroDesktopAsset from "../assets/solar-hero-desktop.png";
import greenJobsMan from "../assets/greenjobs-man.png";

const mediaUrl = (path) =>
  /^https?:\/\//i.test(path) || path.startsWith("/")
    ? path
    : `https://solarismypassion.com/wp-content/uploads/${path}`;

const pill =
  "inline-block cursor-pointer rounded-full border-2 border-sun bg-sun px-6 py-2.5 font-extrabold text-sun-foreground no-underline transition-opacity hover:opacity-90 disabled:opacity-60";

// Replace the three paths in each `slides` list to change a card's photos.
const cards = [
  {
    title: "World-Class Solar Training",
    text: "Learn from industry experts through comprehensive, practical solar courses designed to build real-world skills.",
    slides: [
      { src: "/ecosystem/training-1.svg", alt: "Placeholder for solar training photo 1" },
      { src: "/ecosystem/training-2.svg", alt: "Placeholder for solar training photo 2" },
      { src: "/ecosystem/training-3.svg", alt: "Placeholder for solar training photo 3" },
    ],
  },
  {
    title: "Thriving Solar Community",
    text: "Connect with solar professionals, exchange knowledge, get expert guidance, and grow together.",
    slides: [
      { src: "/ecosystem/community-1.svg", alt: "Placeholder for solar community photo 1" },
      { src: "/ecosystem/community-2.svg", alt: "Placeholder for solar community photo 2" },
      { src: "/ecosystem/community-3.svg", alt: "Placeholder for solar community photo 3" },
    ],
  },
  {
    title: "Dedicated Solar Job Portal",
    text: "Discover exclusive solar industry opportunities and connect your skills with the right employers.",
    slides: [
      { src: "/ecosystem/jobs-1.svg", alt: "Placeholder for solar jobs photo 1" },
      { src: "/ecosystem/jobs-2.svg", alt: "Placeholder for solar jobs photo 2" },
      { src: "/ecosystem/jobs-3.svg", alt: "Placeholder for solar jobs photo 3" },
    ],
  },
];
const SLIDES_PER_CARD = 3;
const INTERVAL_MS = 2000;
export function Ecosystem() {
  // One shared position so all three cards change together.
  const [step, setStep] = useState({ current: 0, previous: -1 });
  const [playing, setPlaying] = useState(false);
  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(
      () =>
        setStep(({ current }) => ({
          current: (current + 1) % SLIDES_PER_CARD,
          previous: current,
        })),
      INTERVAL_MS,
    );
    return () => clearInterval(id);
  }, [playing]);
  return (
    <section
      aria-labelledby="ecosystem-heading"
      className="bg-background px-[max(5%,calc((100%-72rem)/2))] pb-0 pt-12"
    >
      <div className="pb-10 text-center">
        <h2
          id="ecosystem-heading"
          className="text-[clamp(2rem,4.6vw,3.4rem)] font-extrabold leading-[1.1]"
        >
          <span className="block text-sun-deep">Maximum access.</span>
          <span className="block text-primary">Minimal effort.</span>
        </h2>
        <p className="mt-6 text-xl font-medium sm:text-2xl">The Smart Solar Ecosystem</p>
      </div>

      <div className="mx-auto grid max-w-sm gap-12 lg:max-w-[66rem] lg:grid-cols-3 lg:gap-8">
        {cards.map((card) => (
          <article key={card.title} className="text-center">
            <div className="relative isolate aspect-square overflow-hidden rounded-[30px] bg-primary">
              {card.slides.map((slide, i) => {
                const isCurrent = i === step.current;
                // The outgoing photo stays fully visible underneath, so nothing flashes through.
                const layer = isCurrent
                  ? "z-20 opacity-100"
                  : i === step.previous
                    ? "z-10 opacity-100"
                    : "z-0 opacity-0";
                return (
                  <img
                    key={slide.src}
                    src={slide.src}
                    alt={slide.alt}
                    aria-hidden={isCurrent ? undefined : true}
                    width={800}
                    height={800}
                    fetchPriority={i === 0 ? "auto" : "low"}
                    data-current={isCurrent}
                    className={`absolute inset-0 h-full w-full object-cover object-[50%_25%] transition-opacity duration-[600ms] ease-in-out motion-reduce:transition-none ${layer}`}
                  />
                );
              })}
            </div>
            <h3 className="mt-7 text-2xl font-extrabold">{card.title}</h3>
            <p className="mx-auto mt-3 max-w-[19rem]">{card.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
// Replace image with a photo URL when real learner photos are available.
export const testimonials = [
  {
    name: "Arjun Menon",
    role: "Design Engineer",
    city: "Bengaluru",
    headline: "From learner to solar designer",
    quote: "The hands-on lessons made system design clear.",
    tags: ["PV Design", "Sizing", "Layouts"],
    image: "",
  },
  {
    name: "Priya Sharma",
    role: "Project Executive",
    city: "Pune",
    headline: "Confidence on real sites",
    quote: "I now understand how a project runs from survey to commissioning.",
    tags: ["Site Survey", "Installation", "Safety"],
    image: "",
  },
  {
    name: "Rahul Verma",
    role: "Business Owner",
    city: "Delhi",
    headline: "Ready to start my solar business",
    quote: "The business training helped me plan pricing and proposals.",
    tags: ["Costing", "Sales", "Proposals"],
    image: "",
  },
  {
    name: "Sneha Iyer",
    role: "Electrical Engineer",
    city: "Chennai",
    headline: "A smooth switch into solar",
    quote: "Clear guidance helped me apply my electrical skills.",
    tags: ["Solar PV", "Wiring", "Testing"],
    image: "",
  },
  {
    name: "Imran Khan",
    role: "O&M Technician",
    city: "Hyderabad",
    headline: "Better troubleshooting skills",
    quote: "The practical examples helped me find faults faster.",
    tags: ["O&M", "Diagnostics", "BESS"],
    image: "",
  },
];
const bubbles = [
  { name: "Divya", city: "Chennai", quote: "Very practical training", image: "" },
  { name: "Karthik", city: "Hyderabad", quote: "Helpful community", image: "" },
  { name: "Nandini", city: "Coimbatore", quote: "Up-to-date content", image: "" },
  { name: "Rohit", city: "Pune", quote: "Useful job portal", image: "" },
  { name: "Sandeep", city: "Delhi", quote: "Great mentors", image: "" },
  { name: "Megha", city: "Kochi", quote: "Helped me switch careers", image: "" },
];
function Portrait({ name, image, small = false }) {
  return image ? (
    <img
      src={image}
      alt={name}
      width={small ? 64 : 240}
      height={small ? 64 : 280}
      loading="lazy"
      className="h-full w-full object-cover"
    />
  ) : (
    <div role="img" aria-label={`Photo placeholder for ${name}`} className="story-portrait">
      <UserRound size={small ? 24 : 68} strokeWidth={1} aria-hidden="true" />
      {!small && <span className="text-xs font-semibold">Learner photo</span>}
    </div>
  );
}
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touched, setTouched] = useState(false);
  const [restart, setRestart] = useState(0);
  const touchStart = useRef(null);
  const active = testimonials[index] ?? testimonials[0];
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
    const timer = setInterval(() => setIndex((value) => (value + 1) % testimonials.length), 3000);
    return () => clearInterval(timer);
  }, [playing, reduced, hovered, focused, touched, restart]);
  function move(direction) {
    setIndex((value) => (value + direction + testimonials.length) % testimonials.length);
    setRestart((value) => value + 1);
  }
  return (
    <section
      id="testimonials"
      aria-labelledby="stories-heading"
      className="learner-stories scroll-mt-20"
    >
      <header className="relative z-10 px-4 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-story-pale px-5 py-2 text-sm font-bold">
          <Zap size={17} className="text-sun" fill="currentColor" aria-hidden="true" />
          Learner Stories
        </span>
        <h2
          id="stories-heading"
          className="mt-4 text-[clamp(2rem,4vw,3.4rem)] font-extrabold tracking-tight"
        >
          What Our Solar Learners Say
        </h2>
        <p className="mt-3 text-[clamp(1.05rem,2.4vw,1.9rem)] font-extrabold">
          Real Skills. Real Careers. <span className="story-impact">Real Impact.</span>
        </p>
      </header>
      <div className="story-stage">
        <svg className="story-connectors" viewBox="0 0 1200 480" fill="none" aria-hidden="true">
          <path d="M200 75 C280 75 245 165 315 165 M200 240 C265 240 265 250 315 250 M200 405 C280 405 250 340 315 340 M1000 75 C920 75 955 165 885 165 M1000 240 C935 240 935 250 885 250 M1000 405 C920 405 950 340 885 340" />
        </svg>
        {bubbles.map((bubble, i) => (
          <aside
            key={bubble.name}
            className={`story-bubble story-bubble-${i} ${i % 2 ? "story-bubble-amber" : ""}`}
          >
            <div className="story-avatar">
              <Portrait name={bubble.name} image={bubble.image} small />
            </div>
            <div>
              <p className="text-sm font-extrabold leading-snug">“{bubble.quote}”</p>
              <span className="mt-1 block text-[11px] font-medium">
                {bubble.name} · {bubble.city} <span className="story-sample">Sample</span>
              </span>
            </div>
          </aside>
        ))}
        <div className="story-stack">
          <div className="story-layer story-layer-back" aria-hidden="true" />
          <div className="story-layer story-layer-front" aria-hidden="true" />
          <div
            className="story-card"
            data-testid="testimonial-card"
            data-ready={ready}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocusCapture={() => setFocused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
            }}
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
              )
                move(end < touchStart.current ? 1 : -1);
              touchStart.current = null;
            }}
            onTouchCancel={() => {
              touchStart.current = null;
            }}
          >
            <div
              className="flex w-[66%] items-center gap-2"
              aria-label={`Testimonial ${index + 1} of 5`}
            >
              {testimonials.map((story, i) => (
                <span
                  key={story.name}
                  className={`h-1 flex-1 rounded-full ${i === index ? "bg-primary" : "bg-story-rule"}`}
                />
              ))}
            </div>
            <span className="story-sample absolute right-7 top-7">Sample</span>
            <div
              key={index}
              className="story-content"
              aria-live={playing && !focused ? "off" : "polite"}
            >
              <figure className="story-polaroid">
                <span className="story-tape" aria-hidden="true" />
                <div className="story-photo">
                  <Portrait name={active.name} image={active.image} />
                </div>
                <figcaption className="pt-3 text-center text-xs font-semibold">
                  {active.name}
                </figcaption>
              </figure>
              <div className="story-text">
                <p className="text-xl font-extrabold">{active.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {active.role} · {active.city}
                </p>
                <div className="mt-6 flex items-start gap-2">
                  <Quote
                    className="shrink-0 text-sun"
                    size={30}
                    fill="currentColor"
                    aria-hidden="true"
                  />
                  <h3 className="text-[clamp(1.5rem,2.4vw,2rem)] font-extrabold leading-tight">
                    {active.headline}
                  </h3>
                </div>
                <blockquote className="mt-5 text-base leading-relaxed text-muted-foreground">
                  {active.quote}
                </blockquote>
              </div>
              <ul className="story-tags">
                {active.tags.map((tag) => (
                  <li key={tag} className="rounded-full bg-story-pale px-3 py-2 text-xs font-bold">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
            <div className="story-controls">
              <button
                type="button"
                aria-label={playing && !touched ? "Pause testimonials" : "Play testimonials"}
                onClick={() => {
                  if (playing && !touched) setPlaying(false);
                  else {
                    setTouched(false);
                    setPlaying(true);
                  }
                }}
                className="story-control story-control-quiet"
              >
                {playing && !touched ? <Pause size={17} /> : <Play size={17} />}
              </button>
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => move(-1)}
                className="story-control story-control-quiet"
              >
                <ArrowLeft size={19} />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => move(1)}
                className="story-control bg-primary text-primary-foreground"
              >
                <ArrowRight size={19} />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="story-landscape" aria-hidden="true">
        <div className="story-sunrise" />
        <svg viewBox="0 0 1400 120" preserveAspectRatio="none">
          <path d="M0 40L450 105 1400 115 1400 120 0 120Z" fill="currentColor" />
          <path
            d="M0 58L410 110M0 78L290 114M0 100L180 118M60 50L100 120M140 62L185 120M230 74L285 120M325 88L400 120"
            fill="none"
          />
        </svg>
      </div>
    </section>
  );
}
// Replace image with a photo URL when real learner photos are available.
export const scrollingTestimonials = [
  {
    quote: "The lessons were clear and practical.",
    name: "Amit Kumar",
    course: "Practical Solar Training",
    image: "",
  },
  {
    quote: "I finally understand system sizing.",
    name: "Kavya Nair",
    course: "Practical Solar Training",
    image: "",
  },
  {
    quote: "Helpful guidance for starting my business.",
    name: "Ravi Teja",
    course: "Solar Business Training",
    image: "",
  },
  {
    quote: "Large plant design makes sense now.",
    name: "Neha Gupta",
    course: "MW Solar Training",
    image: "",
  },
  {
    quote: "A good introduction to battery storage.",
    name: "Farhan Ali",
    course: "BESS Training",
    image: "",
  },
  {
    quote: "The site examples were very useful.",
    name: "Pooja Desai",
    course: "MW Solar Training",
    image: "",
  },
  {
    quote: "I feel more confident quoting clients.",
    name: "Manoj Pillai",
    course: "Solar Business Training",
    image: "",
  },
  {
    quote: "Safety concepts were explained simply.",
    name: "Anjali Rao",
    course: "BESS Training",
    image: "",
  },
];
function Avatar({ name, image }) {
  return (
    <div className="testimonial-marquee-avatar">
      {image ? (
        <img
          src={image}
          alt={name}
          width={56}
          height={56}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      ) : (
        <span role="img" aria-label={`Avatar placeholder for ${name}`}>
          <UserRound size={28} strokeWidth={1.5} aria-hidden="true" />
        </span>
      )}
    </div>
  );
}
export function ScrollingTestimonials() {
  const [paused, setPaused] = useState(true);
  const [touchPaused, setTouchPaused] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setPaused(media.matches);
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  function renderGroup(duplicate) {
    return (
      <ul
        className={`testimonial-marquee-group ${duplicate ? "testimonial-marquee-duplicate" : ""}`}
        aria-hidden={duplicate}
      >
        {scrollingTestimonials.map((testimonial, index) => (
          <li
            key={testimonial.name}
            data-testid={duplicate ? undefined : `scrolling-testimonial-${index}`}
            className={`testimonial-marquee-card ${index % 2 ? "bg-primary text-primary-foreground" : "bg-quote-grey text-primary"}`}
          >
            <Quote
              className="testimonial-marquee-quote"
              size={50}
              strokeWidth={1}
              fill="currentColor"
              aria-hidden="true"
            />
            <Avatar name={testimonial.name} image={testimonial.image} />
            <div className="min-w-0 flex-1 pr-3">
              <blockquote className="text-[15px] font-extrabold leading-snug">
                “{testimonial.quote}”
              </blockquote>
              <p className="mt-3 text-xs font-extrabold leading-relaxed">
                {testimonial.name}{" "}
                <span className="font-medium opacity-75">· {testimonial.course}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <section
      aria-label="More learner testimonials"
      className="testimonial-marquee-section"
      data-paused={paused}
      data-touch-paused={touchPaused}
    >
      <div
        className="testimonial-marquee-viewport"
        data-testid="marquee-viewport"
        onTouchStart={() => setTouchPaused(true)}
        onTouchEnd={() => setTouchPaused(false)}
        onTouchCancel={() => setTouchPaused(false)}
      >
        <div
          id="testimonial-marquee"
          className="testimonial-marquee-track"
          data-testid="marquee-track"
        >
          {renderGroup(false)}
          {renderGroup(true)}
        </div>
      </div>
    </section>
  );
}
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
function ExpertPortrait({ course }) {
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
function CourseGroup({ duplicate }) {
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
];
const benefitIcons = [Zap, Settings2, FileCheck2, BriefcaseBusiness];
export function UpcomingCourses() {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touched, setTouched] = useState(false);
  const touchStart = useRef(null);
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
  function move(direction, stopAutoplay = true) {
    setIndex((value) => (value + direction + upcomingCourses.length) % upcomingCourses.length);
    if (stopAutoplay) setPlaying(false);
  }
  function showSlide(next) {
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
const YOUTUBE_URL = "https://www.youtube.com/@Solarismypassion/featured";
// Replace these placeholder paths when the real community photos are ready.
export const communityImages = {
  orbit: [
    { src: "/community/member-1.svg", alt: "Placeholder portrait for community member 1" },
    { src: "/community/member-2.svg", alt: "Placeholder portrait for community member 2" },
    { src: "/community/member-3.svg", alt: "Placeholder portrait for community member 3" },
    { src: "/community/member-4.svg", alt: "Placeholder portrait for community member 4" },
  ],
  jobs: {
    src: "/community/greenjobs-worker.svg",
    alt: "Placeholder for a GreenJobs worker holding a solar panel",
  },
  youtube: {
    src: "/community/youtube-laptop.svg",
    alt: "Placeholder for the Solar Is My Passion YouTube laptop preview",
  },
  showcase: {
    src: "/community/showcase-engineers.svg",
    alt: "Placeholder for two solar engineers using a laptop",
  },
};
const youtubeTopics = [
  { label: "Industry Insights", Icon: Play },
  { label: "Expert Podcasts", Icon: Mic },
  { label: "Project Reviews", Icon: BarChart3 },
  { label: "Policy Updates", Icon: Newspaper },
];
export function CommunitySection() {
  const headingRef = useRef(null);
  const [underlineDrawn, setUnderlineDrawn] = useState(false);
  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;
    if (!("IntersectionObserver" in window)) {
      setUnderlineDrawn(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.6)) {
          setUnderlineDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(heading);
    return () => observer.disconnect();
  }, []);
  return (
    <section aria-labelledby="community-heading" className="community-section">
      <header className="community-header">
        <span className="community-label">
          <UsersRound size={18} aria-hidden="true" />
          Our Community
        </span>
        <h2 id="community-heading" ref={headingRef} className="community-heading">
          Solar Is My Passion{" "}
          <span
            className="community-heading-word"
            data-drawn={underlineDrawn}
            data-testid="community-underline"
          >
            Community
          </span>
        </h2>
        <p className="community-subtitle">
          A vibrant community of solar learners, professionals, and industry experts — learn,
          discuss, collaborate, and grow together in the solar domain.
        </p>
      </header>

      <div className="community-grid">
        <article className="community-card community-connect">
          <div className="community-card-copy">
            <h3>Connect with Solar Professionals</h3>
            <span className="community-divider" aria-hidden="true" />
            <p>
              Interact with learners, industry experts and solar professionals from across India.
            </p>
          </div>
          <div
            className="community-orbit"
            role="img"
            aria-label="Four community member portraits orbiting a people icon"
          >
            <span className="community-orbit-ring" aria-hidden="true" />
            <span className="community-orbit-center" aria-hidden="true">
              <UsersRound size={38} strokeWidth={1.8} />
            </span>
            <div className="community-orbit-rotator" aria-hidden="true">
              {communityImages.orbit.map((photo, index) => (
                <div
                  key={photo.src}
                  className={`community-orbit-position community-orbit-position-${index + 1}`}
                >
                  <div className="community-orbit-counter">
                    <img src={photo.src} alt="" width={200} height={200} loading="lazy" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>

        <article className="community-card community-jobs">
          <div className="community-card-copy">
            <div className="community-title-row">
              <span className="community-icon community-icon-green" aria-hidden="true">
                <BriefcaseBusiness size={27} strokeWidth={1.9} />
              </span>
              <h3>
                Find Solar Jobs on <span className="community-green-text">GreenJobs</span>
              </h3>
            </div>
            <span className="community-divider" aria-hidden="true" />
            <p>
              Explore exclusive job and internship opportunities in the solar and renewable energy
              sector on our dedicated job portal —{" "}
              <span className="community-green-text">GreenJobs</span>.
            </p>
          </div>
          <div className="community-card-photo">
            <img
              src={communityImages.jobs.src}
              alt={communityImages.jobs.alt}
              width={600}
              height={500}
              loading="lazy"
            />
          </div>
        </article>

        <a
          className="community-card community-youtube"
          href={YOUTUBE_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Solar Is My Passion on YouTube (opens in a new tab)"
        >
          <div className="community-card-copy">
            <div className="community-title-row">
              <span className="community-icon community-icon-youtube" aria-hidden="true">
                <Play size={29} strokeWidth={1.9} />
              </span>
              <h3>Solar Is My Passion on YouTube</h3>
            </div>
            <span className="community-divider" aria-hidden="true" />
            <p>
              Stay updated with in-depth videos on the solar industry — expert podcasts, policy
              updates, project reviews, and practical insights.
            </p>
          </div>
          <div className="community-youtube-visual">
            <div className="community-laptop">
              <div className="community-laptop-screen">
                <img
                  src={communityImages.youtube.src}
                  alt={communityImages.youtube.alt}
                  width={640}
                  height={400}
                  loading="lazy"
                />
              </div>
              <div className="community-laptop-base" aria-hidden="true" />
            </div>
            <ul className="community-topics" aria-label="YouTube video topics">
              {youtubeTopics.map(({ label, Icon }) => (
                <li key={label}>
                  <Icon size={15} strokeWidth={2} aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </a>

        <article className="community-card community-showcase">
          <div className="community-card-copy">
            <div className="community-title-row">
              <span className="community-icon" aria-hidden="true">
                <Trophy size={28} strokeWidth={1.9} />
              </span>
              <h3>Showcase Your Work &amp; Get Recognized</h3>
            </div>
            <span className="community-divider" aria-hidden="true" />
            <p>
              Share your projects, achievements and learnings, and get featured within the
              community.
            </p>
          </div>
          <div className="community-card-photo">
            <img
              src={communityImages.showcase.src}
              alt={communityImages.showcase.alt}
              width={600}
              height={500}
              loading="lazy"
            />
          </div>
        </article>
      </div>
    </section>
  );
}
const GREENJOBS_URL = "https://jobs.solarismypassion.com";
const visibilityThresholds = Array.from({ length: 21 }, (_, index) => index / 20);
const audiences = [
  { label: "JOB SEEKERS", text: "Find Your Next Role", Icon: UsersRound },
  { label: "RECRUITERS", text: "Hire Skilled Talent", Icon: BriefcaseBusiness },
  { label: "BUSINESSES", text: "Grow Your Business", Icon: Building2 },
];
export function GreenJobsPromo() {
  const sectionRef = useRef(null);
  const [underlinesDrawn, setUnderlinesDrawn] = useState(false);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (!("IntersectionObserver" in window)) {
      setUnderlinesDrawn(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const isVisibleEnough = entries.some(
          (entry) =>
            entry.isIntersecting &&
            (entry.intersectionRatio >= 0.6 ||
              entry.intersectionRect.height >= window.innerHeight * 0.6),
        );
        if (isVisibleEnough) {
          setUnderlinesDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: visibilityThresholds },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      ref={sectionRef}
      aria-labelledby="greenjobs-promo-heading"
      className="greenjobs-promo-section"
      data-testid="greenjobs-promo"
    >
      <div className="greenjobs-promo">
        <div className="greenjobs-promo-content">
          <div className="greenjobs-brand">
            <span className="greenjobs-brand-lockup">
              <span
                className="greenjobs-brand-word greenjobs-underline"
                data-drawn={underlinesDrawn}
                data-testid="greenjobs-brand-underline"
              >
                <span className="greenjobs-green-text">Green</span>
                <span className="greenjobs-dark-text">Jobs</span>
              </span>
              <Leaf className="greenjobs-leaf" size={27} strokeWidth={2.2} aria-hidden="true" />
            </span>
            <span className="greenjobs-brand-divider" aria-hidden="true" />
            <span className="greenjobs-byline">by Solar Is My Passion</span>
          </div>

          <h2 id="greenjobs-promo-heading" className="greenjobs-heading">
            <span className="greenjobs-heading-line">Powering Careers in</span>
            <span
              className="greenjobs-heading-line greenjobs-underline"
              data-drawn={underlinesDrawn}
              data-testid="greenjobs-heading-underline"
            >
              Clean Energy
            </span>
          </h2>

          <p className="greenjobs-description">
            One platform for solar &amp; renewable energy talent, hiring, and business growth.
          </p>

          <ul className="greenjobs-audiences" aria-label="Who GreenJobs is for">
            {audiences.map(({ label, text, Icon }) => (
              <li key={label}>
                <span className="greenjobs-audience-icon" aria-hidden="true">
                  <Icon size={23} strokeWidth={2} />
                </span>
                <span className="greenjobs-audience-copy">
                  <span className="greenjobs-audience-label">{label}</span>
                  <span className="greenjobs-audience-text">{text}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="greenjobs-actions">
            <a className="greenjobs-explore" href={GREENJOBS_URL} target="_blank" rel="noreferrer">
              Explore GreenJobs
              <ArrowRight size={19} strokeWidth={2} aria-hidden="true" />
            </a>
            <span className="greenjobs-actions-divider" aria-hidden="true" />
            <a className="greenjobs-address" href={GREENJOBS_URL} target="_blank" rel="noreferrer">
              <Link2 size={18} strokeWidth={2} aria-hidden="true" />
              jobs.solarismypassion.com
            </a>
          </div>
        </div>

        <div className="greenjobs-promo-photo">
          <svg
            className="greenjobs-photo-curve"
            viewBox="0 0 300 240"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M0 240V0h300C190 45 75 125 0 240Z" fill="var(--greenjobs-curve)" />
          </svg>
          <img
            src={greenJobsMan.url}
            alt="Solar professional in a yellow hard hat and high-visibility vest, standing in front of solar panels"
            width={633}
            height={739}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
const FAQ_GREENJOBS_URL = "https://jobs.solarismypassion.com";
const FAQ_YOUTUBE_URL = "https://www.youtube.com/@Solarismypassion/featured";
export const faqItems = [
  {
    question: "What is Solar Is My Passion?",
    answer:
      "A platform offering solar training, jobs and practical guides for India's solar professionals, businesses and homeowners.",
  },
  {
    question: "Which training programmes do you offer?",
    answer:
      "Our main programmes are Solar Business Training, MW Solar Training, BESS Training and Practical Solar Training.",
  },
  {
    question: "Which course should I choose?",
    answer:
      "Choose based on your goal: starting or growing a business, working on large solar plants, learning battery storage, or building practical skills. Contact us if you are unsure.",
  },
  {
    question: "Who teaches the courses?",
    answer:
      "Our courses are led by solar industry experts. See the Expert Solar Courses section for each course and instructor.",
  },
  {
    question: "How do I find upcoming courses and events?",
    answer:
      "See the Upcoming Solar Courses & Events section for dates, duration, level and total seats.",
  },
  {
    question: "How do I reserve a seat?",
    answer:
      'Click "Reserve Your Seat" on the course or event you want and follow the registration steps.',
  },
  {
    question: "What is the Solar Is My Passion community?",
    answer:
      "A place for solar learners, professionals and experts to discuss, collaborate and share knowledge.",
  },
  {
    question: "What is GreenJobs?",
    answer: (
      <>
        Our job portal for solar and renewable energy, where job seekers find roles, recruiters hire
        talent and businesses grow. Visit{" "}
        <a href={FAQ_GREENJOBS_URL} target="_blank" rel="noreferrer">
          jobs.solarismypassion.com
        </a>
        .
      </>
    ),
  },
  {
    question: "Can I showcase my solar projects?",
    answer:
      "Yes. You can share your projects, achievements and learnings and get featured within the community.",
  },
  {
    question: "Where can I find free solar content and get help?",
    answer: (
      <>
        Watch expert podcasts, policy updates and project reviews on our{" "}
        <a href={FAQ_YOUTUBE_URL} target="_blank" rel="noreferrer">
          YouTube channel
        </a>
        , or reach us through{" "}
        <Link to="/contact-us/">
          Contact us
        </Link>
        .
      </>
    ),
  },
];
export function FaqSection() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
  }, []);
  return (
    <section
      aria-labelledby="faq-heading"
      id="faq"
      className="faq-section scroll-mt-20"
      data-testid="faq-section"
      data-ready={ready}
    >
      <div className="faq-container">
        <h2 id="faq-heading" className="faq-heading">
          Frequently <span>Asked Questions</span>
        </h2>
        <Accordion.Root
          type="single"
          defaultValue="faq-0"
          collapsible
          className="faq-list"
          aria-label="Frequently asked questions"
        >
          {faqItems.map((item, index) => (
            <Accordion.Item key={item.question} value={`faq-${index}`} className="faq-item">
              <Accordion.Header className="faq-header">
                <Accordion.Trigger className="faq-trigger">
                  <span className="faq-question">{item.question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    <Plus className="faq-plus" size={22} strokeWidth={1.8} />
                    <Minus className="faq-minus" size={22} strokeWidth={1.8} />
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="faq-content">
                <div className="faq-answer">{item.answer}</div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
const DESCRIPTION =
  "Training, jobs and practical guides for India’s solar professionals, businesses and homeowners.";
const features = [
  { label: "High-Quality Training", Icon: Diamond },
  { label: "Deep Insights", Icon: Lightbulb },
  { label: "Industrial Experience", Icon: Factory },
];
const band = "scroll-mt-16 px-[max(5%,calc((100%-72rem)/2))] py-16";
const h2 = "mb-4 text-[clamp(1.6rem,4vw,2.4rem)] font-extrabold";
export default function HomePage() {
  return (
    <>
      <section className="relative isolate flex min-h-[720px] items-center overflow-hidden border-b-[0.6rem] border-sun text-primary-foreground lg:h-[730px] lg:min-h-0 lg:bg-primary">
        {/* Desktop: the photo fills the hero from the right edge without extra zoom, so the man
            sits on the right, and the navy overlay covers the rest on the left. */}
        <picture>
          <source media="(min-width: 1024px)" srcSet={heroDesktopAsset} />
          <img
            src={heroAsset}
            alt=""
            width={1366}
            height={911}
            fetchPriority="high"
            className="absolute inset-0 z-0 h-full w-full max-w-none object-cover object-[50%_45%] lg:left-auto lg:w-[78%] lg:object-[50%_70%]"
          />
        </picture>
        <div
          className="absolute inset-0 z-10 bg-hero-gradient lg:bg-hero-gradient-desktop"
          aria-hidden="true"
        />
        <div className="relative z-20 mx-auto w-full max-w-[1440px] pl-[calc(5%_-_10px)] pr-[5%] py-16">
          <div className="max-w-[46rem] lg:w-[58%]">
            <div className="mb-6 flex items-center gap-4 text-sm font-semibold">
              <div className="flex -space-x-2" aria-hidden="true">
                {[0, 1, 2].map((item) => (
                  <span
                    key={item}
                    className={`grid h-9 w-9 place-items-center rounded-full border-2 border-primary-foreground ${
                      item === 1
                        ? "bg-sun text-sun-foreground"
                        : "bg-primary text-primary-foreground"
                    }`}
                  >
                    <UserRound className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                ))}
              </div>
              <span className="h-6 w-px shrink-0 bg-primary-foreground/50" aria-hidden="true" />
              <span>Join India’s solar community</span>
            </div>
            <h1 className="mb-5 text-[clamp(2.35rem,5.2vw,4.75rem)] font-extrabold leading-[1.05]">
              <span className="block whitespace-nowrap">Build your future</span>
              <span className="block whitespace-nowrap">in solar</span>
            </h1>
            <p className="mb-8 max-w-xl text-base leading-relaxed text-primary-foreground/90 sm:text-lg">
              {DESCRIPTION}
            </p>
            <a className={`${pill} mb-10`} href="#training">
              Explore Training
            </a>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:gap-6">
              {features.map(({ label, Icon }) => (
                <div key={label} className="flex items-center gap-3 text-sm font-semibold">
                  <Icon className="h-6 w-6 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Ecosystem />
      <AdBanner />
      <Testimonials />
      <ScrollingTestimonials />
      <SecondAdBanner />
      <ExpertCourses />
      <UpcomingCourses />
      <CommunitySection />
      <GreenJobsPromo />
      <FaqSection />

      <section className={`${band} flex flex-wrap items-center gap-8 bg-tint`}>
        <img
          src={mediaUrl("2023/02/Ajit-Bahadur-2.png")}
          alt="Ajit Bahadur"
          loading="lazy"
          className="w-48 rounded-2xl"
        />
        <div className="min-w-64 flex-1">
          <h2 className={h2}>Ajit Bahadur, founder</h2>
          <p>
            Ajit has spent 20 years in the solar energy sector and started Solar Is My Passion to
            share that knowledge.
          </p>
        </div>
      </section>
    </>
  );
}
