import { useEffect, useState } from "react";

type Slide = { src: string; alt: string };

// Replace the three paths in each `slides` list to change a card's photos.
const cards: { title: string; text: string; slides: Slide[] }[] = [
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
