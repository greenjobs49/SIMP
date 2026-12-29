import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CommunitySection } from "@/components/CommunitySection";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("Community section", () => {
  it("makes the entire YouTube card a new-tab link", () => {
    render(<CommunitySection />);
    const link = screen.getByRole("link", {
      name: "Solar Is My Passion on YouTube (opens in a new tab)",
    });
    expect(link).toHaveClass("community-youtube");
    expect(link).toHaveAttribute("href", "https://www.youtube.com/@Solarismypassion/featured");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer");
  });

  it("draws the underline once when the heading becomes 60% visible", () => {
    let callback: IntersectionObserverCallback = () => {};
    let options: IntersectionObserverInit | undefined;
    const observe = vi.fn();
    const disconnect = vi.fn();

    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(nextCallback: IntersectionObserverCallback, nextOptions?: IntersectionObserverInit) {
          callback = nextCallback;
          options = nextOptions;
        }
        observe = observe;
        disconnect = disconnect;
        unobserve = vi.fn();
        takeRecords = () => [];
      },
    );

    render(<CommunitySection />);
    const underline = screen.getByTestId("community-underline");
    expect(options?.threshold).toBe(0.6);
    expect(observe).toHaveBeenCalledWith(
      screen.getByRole("heading", { name: "Solar Is My Passion Community" }),
    );
    expect(underline).toHaveAttribute("data-drawn", "false");

    act(() => {
      callback(
        [{ isIntersecting: true, intersectionRatio: 0.59 } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      );
    });
    expect(underline).toHaveAttribute("data-drawn", "false");

    act(() => {
      callback(
        [{ isIntersecting: true, intersectionRatio: 0.6 } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      );
    });
    expect(underline).toHaveAttribute("data-drawn", "true");
    expect(disconnect).toHaveBeenCalledOnce();
  });
});
