import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, Quote, UserRound, Zap } from "lucide-react";

// Replace image with a photo URL when real learner photos are available.
export const testimonials = [
  { name: "Arjun Menon", role: "Design Engineer", city: "Bengaluru", headline: "From learner to solar designer", quote: "The hands-on lessons made system design clear.", tags: ["PV Design", "Sizing", "Layouts"], image: "" },
  { name: "Priya Sharma", role: "Project Executive", city: "Pune", headline: "Confidence on real sites", quote: "I now understand how a project runs from survey to commissioning.", tags: ["Site Survey", "Installation", "Safety"], image: "" },
  { name: "Rahul Verma", role: "Business Owner", city: "Delhi", headline: "Ready to start my solar business", quote: "The business training helped me plan pricing and proposals.", tags: ["Costing", "Sales", "Proposals"], image: "" },
  { name: "Sneha Iyer", role: "Electrical Engineer", city: "Chennai", headline: "A smooth switch into solar", quote: "Clear guidance helped me apply my electrical skills.", tags: ["Solar PV", "Wiring", "Testing"], image: "" },
  { name: "Imran Khan", role: "O&M Technician", city: "Hyderabad", headline: "Better troubleshooting skills", quote: "The practical examples helped me find faults faster.", tags: ["O&M", "Diagnostics", "BESS"], image: "" },
];

const bubbles = [
  { name: "Divya", city: "Chennai", quote: "Very practical training", image: "" },
  { name: "Karthik", city: "Hyderabad", quote: "Helpful community", image: "" },
  { name: "Nandini", city: "Coimbatore", quote: "Up-to-date content", image: "" },
  { name: "Rohit", city: "Pune", quote: "Useful job portal", image: "" },
  { name: "Sandeep", city: "Delhi", quote: "Great mentors", image: "" },
  { name: "Megha", city: "Kochi", quote: "Helped me switch careers", image: "" },
];

function Portrait({ name, image, small = false }: { name: string; image: string; small?: boolean }) {
  return image ? <img src={image} alt={name} width={small ? 64 : 240} height={small ? 64 : 280} loading="lazy" className="h-full w-full object-cover" /> : (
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
  const touchStart = useRef<number | null>(null);
  const active = testimonials[index] ?? testimonials[0]!;

  useEffect(() => {
    setReady(true);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { setReduced(media.matches); setPlaying(!media.matches); };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!playing || reduced || hovered || focused || touched) return;
    const timer = setInterval(() => setIndex((value) => (value + 1) % testimonials.length), 3000);
    return () => clearInterval(timer);
  }, [playing, reduced, hovered, focused, touched, restart]);

  function move(direction: number) {
    setIndex((value) => (value + direction + testimonials.length) % testimonials.length);
    setRestart((value) => value + 1);
  }

  return (
    <section id="testimonials" aria-labelledby="stories-heading" className="learner-stories scroll-mt-20">
      <header className="relative z-10 px-4 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-story-pale px-5 py-2 text-sm font-bold"><Zap size={17} className="text-sun" fill="currentColor" aria-hidden="true" />Learner Stories</span>
        <h2 id="stories-heading" className="mt-4 text-[clamp(2rem,4vw,3.4rem)] font-extrabold tracking-tight">What Our Solar Learners Say</h2>
        <p className="mt-3 text-[clamp(1.05rem,2.4vw,1.9rem)] font-extrabold">Real Skills. Real Careers. <span className="story-impact">Real Impact.</span></p>
      </header>
      <div className="story-stage">
        <svg className="story-connectors" viewBox="0 0 1200 480" fill="none" aria-hidden="true">
          <path d="M200 75 C280 75 245 165 315 165 M200 240 C265 240 265 250 315 250 M200 405 C280 405 250 340 315 340 M1000 75 C920 75 955 165 885 165 M1000 240 C935 240 935 250 885 250 M1000 405 C920 405 950 340 885 340" />
        </svg>
        {bubbles.map((bubble, i) => (
          <aside key={bubble.name} className={`story-bubble story-bubble-${i} ${i % 2 ? "story-bubble-amber" : ""}`}>
            <div className="story-avatar"><Portrait name={bubble.name} image={bubble.image} small /></div>
            <div><p className="text-sm font-extrabold leading-snug">“{bubble.quote}”</p><span className="mt-1 block text-[11px] font-medium">{bubble.name} · {bubble.city} <span className="story-sample">Sample</span></span></div>
          </aside>
        ))}
        <div className="story-stack">
          <div className="story-layer story-layer-back" aria-hidden="true" />
          <div className="story-layer story-layer-front" aria-hidden="true" />
          <div className="story-card" data-testid="testimonial-card" data-ready={ready}
            onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
            onFocusCapture={() => setFocused(true)}
            onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
            onTouchStart={(event) => { setTouched(true); touchStart.current = event.touches[0]?.clientX ?? null; }}
            onTouchEnd={(event) => { const end = event.changedTouches[0]?.clientX; if (touchStart.current !== null && end !== undefined && Math.abs(end - touchStart.current) > 40) move(end < touchStart.current ? 1 : -1); touchStart.current = null; }}
            onTouchCancel={() => { touchStart.current = null; }}>
            <div className="flex w-[66%] items-center gap-2" aria-label={`Testimonial ${index + 1} of 5`}>
              {testimonials.map((story, i) => <span key={story.name} className={`h-1 flex-1 rounded-full ${i === index ? "bg-primary" : "bg-story-rule"}`} />)}
            </div>
            <span className="story-sample absolute right-7 top-7">Sample</span>
            <div key={index} className="story-content" aria-live={playing && !focused ? "off" : "polite"}>
              <figure className="story-polaroid"><span className="story-tape" aria-hidden="true" /><div className="story-photo"><Portrait name={active.name} image={active.image} /></div><figcaption className="pt-3 text-center text-xs font-semibold">{active.name}</figcaption></figure>
              <div className="story-text">
                <p className="text-xl font-extrabold">{active.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{active.role} · {active.city}</p>
                <div className="mt-6 flex items-start gap-2"><Quote className="shrink-0 text-sun" size={30} fill="currentColor" aria-hidden="true" /><h3 className="text-[clamp(1.5rem,2.4vw,2rem)] font-extrabold leading-tight">{active.headline}</h3></div>
                <blockquote className="mt-5 text-base leading-relaxed text-muted-foreground">{active.quote}</blockquote>
              </div>
              <ul className="story-tags">{active.tags.map((tag) => <li key={tag} className="rounded-full bg-story-pale px-3 py-2 text-xs font-bold">{tag}</li>)}</ul>
            </div>
            <div className="story-controls">
              <button type="button" aria-label={playing && !touched ? "Pause testimonials" : "Play testimonials"} onClick={() => { if (playing && !touched) setPlaying(false); else { setTouched(false); setPlaying(true); } }} className="story-control story-control-quiet">{playing && !touched ? <Pause size={17} /> : <Play size={17} />}</button>
              <button type="button" aria-label="Previous testimonial" onClick={() => move(-1)} className="story-control story-control-quiet"><ArrowLeft size={19} /></button>
              <button type="button" aria-label="Next testimonial" onClick={() => move(1)} className="story-control bg-primary text-primary-foreground"><ArrowRight size={19} /></button>
            </div>
          </div>
        </div>
      </div>
      <div className="story-landscape" aria-hidden="true"><div className="story-sunrise" /><svg viewBox="0 0 1400 120" preserveAspectRatio="none"><path d="M0 40L450 105 1400 115 1400 120 0 120Z" fill="currentColor" /><path d="M0 58L410 110M0 78L290 114M0 100L180 118M60 50L100 120M140 62L185 120M230 74L285 120M325 88L400 120" fill="none" /></svg></div>
    </section>
  );
}
