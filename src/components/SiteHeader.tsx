import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { mediaUrl } from "@/lib/content-rules";

const trainingCourses = [
  ["Solar Business Training", "solar-installation-training"],
  ["MW Solar Training", "mw-solar-training"],
  ["BESS Training", "bess-training"],
  ["Practical Solar Training", "practical-solar-training"],
] as const;

const navItem =
  "rounded-md px-3 py-2 text-[0.95rem] font-semibold text-foreground no-underline transition-colors hover:bg-tint focus-visible:bg-tint";
const contactPill =
  "inline-flex cursor-pointer items-center justify-center rounded-full border border-primary bg-background px-6 py-2.5 font-semibold text-primary no-underline transition-colors hover:border-sun hover:bg-sun hover:text-sun-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function TrainingMenu() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const arrow = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        arrow.current?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="relative flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <Link
        to="/$"
        params={{ _splat: "solar-training" }}
        className={`${navItem} pr-1`}
        onFocus={() => setOpen(true)}
      >
        Training
      </Link>
      <button
        ref={arrow}
        type="button"
        className="-ml-1 grid h-8 w-7 cursor-pointer place-items-center rounded-md hover:bg-tint focus-visible:bg-tint"
        aria-label="Training menu"
        aria-expanded={open}
        aria-controls="training-dropdown"
        onClick={() => setOpen((value) => !value)}
      >
        <ChevronDown
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      <div
        id="training-dropdown"
        className={`absolute left-1/2 top-full w-72 -translate-x-1/2 pt-4 transition-all duration-200 ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <div className="rounded-2xl border border-rule bg-popover p-2 shadow-[var(--shadow-dropdown)]">
          {trainingCourses.map(([name, slug]) => (
            <Link
              key={slug}
              to="/$"
              params={{ _splat: slug }}
              className="block rounded-xl px-4 py-3 text-sm font-semibold text-popover-foreground no-underline transition-colors hover:bg-accent focus-visible:bg-accent"
              onClick={() => setOpen(false)}
            >
              {name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const [open, setOpen] = useState(false);
  const [trainingOpen, setTrainingOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    setTrainingOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-background">
      <div className="mx-auto grid h-[76px] max-w-[1440px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 pl-[calc(5%_-_10px)] pr-[5%] lg:h-[90px] lg:grid-cols-[1fr_auto_1fr]">
        <Link to="/" className="shrink-0 justify-self-start" aria-label="Solar Is My Passion home">
          <img
            src={mediaUrl("2023/04/cropped-solarismypassion.png")}
            alt="Solar Is My Passion"
            className="block h-12 w-auto"
            fetchPriority="high"
          />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          <Link to="/" className={navItem}>
            Home
          </Link>
          <TrainingMenu />
          <Link to="/community" className={navItem}>
            Community
          </Link>
          <a href="http://jobs.solarismypassion.com" className={navItem}>
            Jobs
          </a>
          <a href="https://www.ecohouseindia.com/" className={navItem}>
            SPL Marketplace
          </a>
        </nav>

        <div className="hidden justify-self-end lg:block">
          <Link to="/$" params={{ _splat: "contact-us" }} className={contactPill}>
            Contact us
          </Link>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-primary text-primary lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <div
          id="mobile-navigation"
          className="max-h-[calc(100vh-76px)] overflow-y-auto border-t border-rule bg-background px-[5%] py-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            <Link to="/" className="py-3 font-semibold no-underline">
              Home
            </Link>
            <button
              type="button"
              className="flex w-full cursor-pointer items-center justify-between py-3 text-left font-semibold"
              aria-expanded={trainingOpen}
              aria-controls="mobile-training-links"
              onClick={() => setTrainingOpen((value) => !value)}
            >
              Training
              <ChevronDown
                className={`h-4 w-4 transition-transform ${trainingOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            {trainingOpen && (
              <div
                id="mobile-training-links"
                className="mb-2 ml-2 flex flex-col border-l border-rule pl-4"
              >
                <Link
                  to="/$"
                  params={{ _splat: "solar-training" }}
                  className="py-2.5 text-sm font-semibold no-underline"
                >
                  Training overview
                </Link>
                {trainingCourses.map(([name, slug]) => (
                  <Link
                    key={slug}
                    to="/$"
                    params={{ _splat: slug }}
                    className="py-2.5 text-sm no-underline"
                  >
                    {name}
                  </Link>
                ))}
              </div>
            )}
            <Link to="/community" className="py-3 font-semibold no-underline">
              Community
            </Link>
            <a href="http://jobs.solarismypassion.com" className="py-3 font-semibold no-underline">
              Jobs
            </a>
            <a href="https://www.ecohouseindia.com/" className="py-3 font-semibold no-underline">
              SPL Marketplace
            </a>
            <Link
              to="/$"
              params={{ _splat: "contact-us" }}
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
