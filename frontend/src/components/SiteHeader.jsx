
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
  "rounded-md px-3 py-2 text-[0.95rem] font-semibold text-foreground no-underline transition-colors hover:bg-tint hover:text-primary focus-visible:bg-tint whitespace-nowrap";

const contactPill =
  "inline-flex cursor-pointer items-center justify-center rounded-full border border-primary bg-background px-6 py-2.5 text-[0.95rem] font-semibold text-primary no-underline transition-colors hover:border-sun hover:bg-sun hover:text-sun-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring whitespace-nowrap";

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
    <header className="sticky top-0 z-50 border-b border-rule bg-background">
      <div className="mx-auto grid h-[76px] max-w-[1440px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 pl-[calc(5%_-_10px)] pr-[5%] lg:h-[90px] lg:grid-cols-[1fr_auto_1fr]">

        {/* Logo - Left */}
        <Link
          to="/"
          className="shrink-0 justify-self-start"
          aria-label="Solar Is My Passion home"
        >
          <img
            src={upload("2023/04/cropped-solarismypassion.png")}
            alt="Solar Is My Passion"
            className="block h-12 w-auto"
            fetchPriority="high"
          />
        </Link>

        {/* Desktop Navigation - Centre */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center justify-center gap-1 lg:flex"
        >
          <Link to="/" className={navItem}>
            Home
          </Link>

          <Link to="/blog/" className={navItem}>
            Blogs
          </Link>

          {/* Training Dropdown */}
          <div ref={trainingRef} className="relative flex items-center">
            <Link
              to="/solar-installation-training/"
              className={`${navItem} pr-1`}
            >
              Solar Training
            </Link>

            <button
              type="button"
              className="-ml-1 grid h-8 w-7 cursor-pointer place-items-center rounded-md hover:bg-tint focus-visible:bg-tint"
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

            <div
              id="training-dropdown"
              className={`absolute left-1/2 top-full w-72 -translate-x-1/2 pt-4 transition-all duration-200 ${
                trainingOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible pointer-events-none -translate-y-2 opacity-0"
              }`}
            >
              <div className="rounded-2xl border border-rule bg-popover p-2 shadow-[var(--shadow-dropdown)]">
                {trainingCourses.map(([name, slug]) => (
                  <Link
                    key={slug}
                    to={`/${slug}/`}
                    className="block rounded-xl px-4 py-3 text-sm font-semibold text-popover-foreground no-underline transition-colors hover:bg-accent focus-visible:bg-accent"
                    onClick={() => setTrainingOpen(false)}
                  >
                    {name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link to="/#community-heading" className={navItem}>
            Community
          </Link>

          <Link to="/awards/" className={navItem}>
            SIMP Awards
          </Link>

          <a
            href="https://jobs.solarismypassion.com"
            target="_blank"
            rel="noreferrer"
            className={navItem}
          >
            Jobs
          </a>

          <a
            href="https://www.ecohouseindia.com/"
            target="_blank"
            rel="noreferrer"
            className={navItem}
          >
            SPL Marketplace
          </a>
        </nav>

        {/* Contact Us - Right */}
        <div className="hidden justify-self-end lg:block">
          <Link to="/contact-us/" className={contactPill}>
            Contact us
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-primary text-primary lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((value) => !value)}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="max-h-[calc(100vh-76px)] overflow-y-auto border-t border-rule bg-background px-[5%] py-4 lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col"
          >
            <Link to="/" className="py-3 font-semibold no-underline">
              Home
            </Link>

            <Link to="/blog/" className="py-3 font-semibold no-underline">
              Blogs
            </Link>

            {/* Mobile Training Dropdown */}
            <button
              type="button"
              className="flex w-full cursor-pointer items-center justify-between py-3 text-left font-semibold"
              aria-expanded={trainingOpen}
              aria-controls="mobile-training-links"
              onClick={() => setTrainingOpen((value) => !value)}
            >
              Solar Training
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  trainingOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {trainingOpen && (
              <div
                id="mobile-training-links"
                className="mb-2 ml-2 flex flex-col border-l border-rule pl-4"
              >
                {trainingCourses.map(([name, slug]) => (
                  <Link
                    key={slug}
                    to={`/${slug}/`}
                    className="py-2.5 text-sm font-semibold no-underline"
                  >
                    {name}
                  </Link>
                ))}
              </div>
            )}

            <Link
              to="/#community-heading"
              className="py-3 font-semibold no-underline"
            >
              Community
            </Link>

            <Link
              to="/awards/"
              className="py-3 font-semibold no-underline"
            >
              SIMP Awards
            </Link>

            <a
              href="https://jobs.solarismypassion.com"
              className="py-3 font-semibold no-underline"
            >
              Jobs
            </a>

            <a
              href="https://www.ecohouseindia.com/"
              className="py-3 font-semibold no-underline"
            >
              SPL Marketplace
            </a>

            <Link
              to="/contact-us/"
              className={`${contactPill} mt-3 self-start`}
            >
              Contact us
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
