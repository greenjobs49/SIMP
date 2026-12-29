import { useEffect, useRef, useState } from "react";
import {
  BarChart3,
  BriefcaseBusiness,
  Mic,
  Newspaper,
  Trophy,
  UsersRound,
  Youtube,
} from "lucide-react";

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
} as const;

const youtubeTopics = [
  { label: "Industry Insights", Icon: Youtube },
  { label: "Expert Podcasts", Icon: Mic },
  { label: "Project Reviews", Icon: BarChart3 },
  { label: "Policy Updates", Icon: Newspaper },
] as const;

export function CommunitySection() {
  const headingRef = useRef<HTMLHeadingElement>(null);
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
            <p>Interact with learners, industry experts and solar professionals from across India.</p>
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
              sector on our dedicated job portal — <span className="community-green-text">GreenJobs</span>.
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
                <Youtube size={29} strokeWidth={1.9} />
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
