
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { upload } from "../lib/wp.js";

const trainingCourses = [
  ["Solar Business Training", "solar-installation-training"],
  ["MW Solar Training", "mw-solar-training"],
  ["BESS Training", "bess-training"],
  ["Practical Solar Training", "practical-solar-training"],
];

const navItem =
  "rounded-lg px-3 py-2 text-sm font-semibold text-foreground no-underline transition-colors hover:bg-tint hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const contactPill =
  "inline-flex items-center justify-center rounded-full border border-primary bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground no-underline transition-colors hover:border-sun hover:bg-sun hover:text-sun-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export default function SiteHeader() {
  const { pathname } = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [trainingOpen, setTrainingOpen] = useState(false);

  const trainingRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
    setTrainingOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!trainingOpen) return undefined;

    const handlePointerDown = (event) => {
      if (!trainingRef.current?.contains(event.target)) {
        setTrainingOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setTrainingOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [trainingOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-background/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-between gap-5 px-[5%] lg:min-h-[90px]">

        <Link
          to="/"
          className="shrink-0"
          aria-label="Solar Is My Passion home"
        >
          <img
            src={upload("2023/04/cropped-solarismypassion.png")}
            alt="Solar Is My Passion"
            className="block h-11 w-auto sm:h-12"
            fetchPriority="high"
          />
        </Link>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-primary text-primary lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="main-navigation"
          onClick={() => setMobileOpen((value) => !value)}
        >
          {mobileOpen ? (
            <X size={21} aria-hidden="true" />
          ) : (
            <Menu size={21} aria-hidden="true" />
          )}
        </button>

        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`${
            mobileOpen
              ? "absolute left-0 right-0 top-full flex border-t border-rule bg-background px-[5%] py-4 shadow-lg"
              : "hidden"
          } flex-col items-stretch gap-1 lg:static lg:flex lg:flex-row lg:items-center lg:gap-1 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
        >
          <Link to="/blog/" className={navItem}>
            Blogs
          </Link>

          <div ref={trainingRef} className="relative">
            <div className="flex items-center">
              <Link
                to="/solar-installation-training/"
                className={`${navItem} flex-1`}
                onClick={() => setTrainingOpen(false)}
              >
                Solar Training
              </Link>

              <button
                type="button"
                className="grid h-9 w-9 place-items-center rounded-lg text-primary hover:bg-tint"
                aria-label="Show training courses"
                aria-expanded={trainingOpen}
                aria-controls="training-dropdown"
                onClick={() => setTrainingOpen((value) => !value)}
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    trainingOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {trainingOpen && (
              <div
                id="training-dropdown"
                className="z-50 mt-1 flex flex-col rounded-xl border border-rule bg-popover p-2 shadow-[var(--shadow-dropdown)] lg:absolute lg:left-0 lg:top-full lg:mt-3 lg:w-72"
              >
                {trainingCourses.map(([name, slug]) => (
                  <Link
                    key={slug}
                    to={`/${slug}/`}
                    className="rounded-lg px-4 py-3 text-sm font-semibold text-popover-foreground no-underline transition-colors hover:bg-accent"
                    onClick={() => setTrainingOpen(false)}
                  >
                    {name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/awards/" className={navItem}>
            SIMP Awards
          </Link>

          <a
            href="https://jobs.solarismypassion.com"
            className={navItem}
          >
            Jobs
          </a>

          <a
            href="https://www.ecohouseindia.com/"
            className={navItem}
          >
            Marketplace
          </a>

          <Link to="/contact-us/" className={`${contactPill} ml-1`}>
            Contact us
          </Link>
        </nav>
      </div>
    </header>
  );
}
