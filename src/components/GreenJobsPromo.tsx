import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Leaf,
  Link2,
  UsersRound,
} from "lucide-react";
import greenJobsMan from "@/assets/greenjobs-man.png.asset.json";

const GREENJOBS_URL = "https://jobs.solarismypassion.com";
const visibilityThresholds = Array.from({ length: 21 }, (_, index) => index / 20);

const audiences = [
  { label: "JOB SEEKERS", text: "Find Your Next Role", Icon: UsersRound },
  { label: "RECRUITERS", text: "Hire Skilled Talent", Icon: BriefcaseBusiness },
  { label: "BUSINESSES", text: "Grow Your Business", Icon: Building2 },
] as const;

export function GreenJobsPromo() {
  const sectionRef = useRef<HTMLElement>(null);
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
            <a
              className="greenjobs-explore"
              href={GREENJOBS_URL}
              target="_blank"
              rel="noreferrer"
            >
              Explore GreenJobs
              <ArrowRight size={19} strokeWidth={2} aria-hidden="true" />
            </a>
            <span className="greenjobs-actions-divider" aria-hidden="true" />
            <a
              className="greenjobs-address"
              href={GREENJOBS_URL}
              target="_blank"
              rel="noreferrer"
            >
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
