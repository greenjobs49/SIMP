import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { UpcomingCourses } from "@/components/UpcomingCourses";

const tick = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms);
  });
const current = () => screen.getByTestId("upcoming-slider").getAttribute("data-index");

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("Upcoming courses and events", () => {
  it("advances every three seconds and loops through all four slides", () => {
    render(<UpcomingCourses />);
    tick(2999);
    expect(current()).toBe("0");
    tick(1);
    expect(current()).toBe("1");
    tick(9000);
    expect(current()).toBe("0");
  });

  it("arrows wrap and stop automatic rotation", () => {
    render(<UpcomingCourses />);
    fireEvent.click(screen.getByRole("button", { name: "Previous course or event" }));
    expect(current()).toBe("3");
    tick(6000);
    expect(current()).toBe("3");
    fireEvent.click(screen.getByRole("button", { name: "Next course or event" }));
    expect(current()).toBe("0");
  });

  it("dots select a slide and stop automatic rotation", () => {
    render(<UpcomingCourses />);
    fireEvent.click(screen.getByRole("button", { name: "Show slide 3: BESS Design Fundamentals" }));
    expect(current()).toBe("2");
    tick(6000);
    expect(current()).toBe("2");
  });

  it("pauses on hover and resumes after leaving", () => {
    render(<UpcomingCourses />);
    const card = screen.getByTestId("upcoming-card");
    fireEvent.mouseEnter(card);
    tick(6000);
    expect(current()).toBe("0");
    fireEvent.mouseLeave(card);
    tick(3000);
    expect(current()).toBe("1");
  });

  it("pauses while focused and resumes when focus leaves", () => {
    render(<UpcomingCourses />);
    const slider = screen.getByTestId("upcoming-slider");
    fireEvent.focus(slider);
    tick(6000);
    expect(current()).toBe("0");
    fireEvent.blur(slider, { relatedTarget: document.body });
    tick(3000);
    expect(current()).toBe("1");
  });

  it("supports keyboard arrows and touch swipes", () => {
    render(<UpcomingCourses />);
    const slider = screen.getByTestId("upcoming-slider");
    fireEvent.keyDown(slider, { key: "ArrowRight" });
    expect(current()).toBe("1");
    fireEvent.keyDown(slider, { key: "ArrowLeft" });
    expect(current()).toBe("0");

    cleanup();
    render(<UpcomingCourses />);
    const card = screen.getByTestId("upcoming-card");
    fireEvent.touchStart(card, { touches: [{ clientX: 250 }] });
    tick(6000);
    expect(current()).toBe("0");
    fireEvent.touchEnd(card, { changedTouches: [{ clientX: 100 }] });
    expect(current()).toBe("1");
    tick(3000);
    expect(current()).toBe("2");
  });

  it("does not autoplay with reduced motion, but the controls still work", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    } as unknown as MediaQueryList);
    render(<UpcomingCourses />);
    tick(9000);
    expect(current()).toBe("0");
    fireEvent.click(screen.getByRole("button", { name: "Next course or event" }));
    expect(current()).toBe("1");
  });
});
