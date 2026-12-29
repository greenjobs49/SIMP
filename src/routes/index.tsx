import { createFileRoute, type ErrorComponentProps } from "@tanstack/react-router";
import { Diamond, Factory, Lightbulb, UserRound } from "lucide-react";
import heroDesktopAsset from "@/assets/solar-hero-desktop.png.asset.json";
import heroAsset from "@/assets/solar-hero-v2.webp.asset.json";
import { AdBanner } from "@/components/AdBanner";
import { CommunitySection } from "@/components/CommunitySection";
import { Ecosystem } from "@/components/Ecosystem";
import { ExpertCourses } from "@/components/ExpertCourses";
import { FaqSection } from "@/components/FaqSection";
import { GreenJobsPromo } from "@/components/GreenJobsPromo";
import { SecondAdBanner } from "@/components/SecondAdBanner";
import { ScrollingTestimonials } from "@/components/ScrollingTestimonials";
import { Testimonials } from "@/components/Testimonials";
import { UpcomingCourses } from "@/components/UpcomingCourses";
import { mediaUrl, pill } from "@/lib/content-rules";

const DESCRIPTION =
  "Training, jobs and practical guides for India’s solar professionals, businesses and homeowners.";
const features = [
  { label: "High-Quality Training", Icon: Diamond },
  { label: "Deep Insights", Icon: Lightbulb },
  { label: "Industrial Experience", Icon: Factory },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Solar Is My Passion — solar training, jobs and guides for India" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Solar Is My Passion" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
  errorComponent: ({ error }: ErrorComponentProps) => (
    <p className="mx-auto max-w-5xl px-[5%] py-8">
      {error instanceof Error && error.message ? error.message : "This page could not be loaded."}
    </p>
  ),
  notFoundComponent: () => <p className="mx-auto max-w-5xl px-[5%] py-8">Page not found.</p>,
});

const band = "scroll-mt-16 px-[max(5%,calc((100%-72rem)/2))] py-16";
const h2 = "mb-4 text-[clamp(1.6rem,4vw,2.4rem)] font-extrabold";

function Home() {
  return (
    <>
      <section className="relative isolate flex min-h-[720px] items-center overflow-hidden border-b-[0.6rem] border-sun text-primary-foreground lg:h-[730px] lg:min-h-0 lg:bg-primary">
        {/* Desktop: the photo fills the hero from the right edge without extra zoom, so the man
            sits on the right, and the navy overlay covers the rest on the left. */}
        <picture>
          <source media="(min-width: 1024px)" srcSet={heroDesktopAsset.url} />
          <img
            src={heroAsset.url}
            alt=""
            width={1366}
            height={911}
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full max-w-none object-cover object-[50%_45%] lg:left-auto lg:w-[78%] lg:object-[50%_70%]"
          />
        </picture>
        <div
          className="absolute inset-0 -z-10 bg-hero-gradient lg:bg-hero-gradient-desktop"
          aria-hidden="true"
        />
        <div className="mx-auto w-full max-w-[1440px] pl-[calc(5%_-_10px)] pr-[5%] py-16">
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
