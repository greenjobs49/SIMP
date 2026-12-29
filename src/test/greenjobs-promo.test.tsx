import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GreenJobsPromo } from "@/components/GreenJobsPromo";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function observerEntry(intersectionRatio: number, visibleHeight = 100) {
  return {
    isIntersecting: true,
    intersectionRatio,
    intersectionRect: { height: visibleHeight },
  } as IntersectionObserverEntry;
}

describe("GreenJobs promo", () => {
  it("opens both GreenJobs links in a new tab", () => {
    render(<GreenJobsPromo />);
    const links = [
      screen.getByRole("link", { name: "Explore GreenJobs" }),
      screen.getByRole("link", { name: "jobs.solarismypassion.com" }),
    ];
    for (const link of links) {
      expect(link).toHaveAttribute("href", "https://jobs.solarismypassion.com");
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noreferrer");
    }
  });

  it("draws both underlines together once the section is 60% visible", () => {
    let callback: IntersectionObserverCallback = () => {};
    const observe = vi.fn();
    const disconnect = vi.fn();
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(nextCallback: IntersectionObserverCallback) {
          callback = nextCallback;
        }
        observe = observe;
        disconnect = disconnect;
        unobserve = vi.fn();
        takeRecords = () => [];
      },
    );

    render(<GreenJobsPromo />);
    const brand = screen.getByTestId("greenjobs-brand-underline");
    const heading = screen.getByTestId("greenjobs-heading-underline");
    expect(observe).toHaveBeenCalledWith(screen.getByTestId("greenjobs-promo"));
    expect(brand).toHaveAttribute("data-drawn", "false");
    expect(heading).toHaveAttribute("data-drawn", "false");

    act(() => {
      callback([observerEntry(0.59)], {} as IntersectionObserver);
    });
    expect(brand).toHaveAttribute("data-drawn", "false");
    expect(heading).toHaveAttribute("data-drawn", "false");

    act(() => {
      callback([observerEntry(0.6)], {} as IntersectionObserver);
    });
    expect(brand).toHaveAttribute("data-drawn", "true");
    expect(heading).toHaveAttribute("data-drawn", "true");
    expect(disconnect).toHaveBeenCalledOnce();
  });

  it("draws the underlines when a tall section fills most of a small screen", () => {
    let callback: IntersectionObserverCallback = () => {};
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(nextCallback: IntersectionObserverCallback) {
          callback = nextCallback;
        }
        observe = vi.fn();
        disconnect = vi.fn();
        unobserve = vi.fn();
        takeRecords = () => [];
      },
    );

    render(<GreenJobsPromo />);
    act(() => {
      callback([observerEntry(0.4, 500)], {} as IntersectionObserver);
    });
    expect(screen.getByTestId("greenjobs-brand-underline")).toHaveAttribute(
      "data-drawn",
      "true",
    );
    expect(screen.getByTestId("greenjobs-heading-underline")).toHaveAttribute(
      "data-drawn",
      "true",
    );
  });
});
