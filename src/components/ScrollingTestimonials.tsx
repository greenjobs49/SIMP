import { useEffect, useState } from "react";
import { Quote, UserRound } from "lucide-react";

// Replace image with a photo URL when real learner photos are available.
export const scrollingTestimonials = [
  { quote: "The lessons were clear and practical.", name: "Amit Kumar", course: "Practical Solar Training", image: "" },
  { quote: "I finally understand system sizing.", name: "Kavya Nair", course: "Practical Solar Training", image: "" },
  { quote: "Helpful guidance for starting my business.", name: "Ravi Teja", course: "Solar Business Training", image: "" },
  { quote: "Large plant design makes sense now.", name: "Neha Gupta", course: "MW Solar Training", image: "" },
  { quote: "A good introduction to battery storage.", name: "Farhan Ali", course: "BESS Training", image: "" },
  { quote: "The site examples were very useful.", name: "Pooja Desai", course: "MW Solar Training", image: "" },
  { quote: "I feel more confident quoting clients.", name: "Manoj Pillai", course: "Solar Business Training", image: "" },
  { quote: "Safety concepts were explained simply.", name: "Anjali Rao", course: "BESS Training", image: "" },
];

function Avatar({ name, image }: { name: string; image: string }) {
  return (
    <div className="testimonial-marquee-avatar">
      {image ? (
        <img src={image} alt={name} width={56} height={56} loading="lazy" className="h-full w-full object-cover" />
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

  function renderGroup(duplicate: boolean) {
    return (
      <ul className={`testimonial-marquee-group ${duplicate ? "testimonial-marquee-duplicate" : ""}`} aria-hidden={duplicate}>
        {scrollingTestimonials.map((testimonial, index) => (
          <li
            key={testimonial.name}
            data-testid={duplicate ? undefined : `scrolling-testimonial-${index}`}
            className={`testimonial-marquee-card ${index % 2 ? "bg-primary text-primary-foreground" : "bg-quote-grey text-primary"}`}
          >
            <Quote className="testimonial-marquee-quote" size={50} strokeWidth={1} fill="currentColor" aria-hidden="true" />
            <Avatar name={testimonial.name} image={testimonial.image} />
            <div className="min-w-0 flex-1 pr-3">
              <blockquote className="text-[15px] font-extrabold leading-snug">“{testimonial.quote}”</blockquote>
              <p className="mt-3 text-xs font-extrabold leading-relaxed">
                {testimonial.name} <span className="font-medium opacity-75">· {testimonial.course}</span>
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
        <div id="testimonial-marquee" className="testimonial-marquee-track" data-testid="marquee-track">
          {renderGroup(false)}
          {renderGroup(true)}
        </div>
      </div>
    </section>
  );
}
