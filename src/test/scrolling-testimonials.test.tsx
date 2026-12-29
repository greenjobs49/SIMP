import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ScrollingTestimonials } from "@/components/ScrollingTestimonials";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe("Scrolling learner testimonials", () => {
  it("pauses during touch and resumes when the touch ends", () => {
    render(<ScrollingTestimonials />);
    const section = screen.getByRole("region", { name: "More learner testimonials" });
    const viewport = screen.getByTestId("marquee-viewport");
    fireEvent.touchStart(viewport);
    expect(section).toHaveAttribute("data-touch-paused", "true");
    fireEvent.touchEnd(viewport);
    expect(section).toHaveAttribute("data-touch-paused", "false");
  });

  it("does not start moving when reduced motion is requested", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() } as unknown as MediaQueryList);
    render(<ScrollingTestimonials />);
    const section = screen.getByRole("region", { name: "More learner testimonials" });
    expect(section).toHaveAttribute("data-paused", "true");
  });
});
