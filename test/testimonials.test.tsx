import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Testimonials } from "@/components/HomePage.jsx";

const tick = (ms: number) => act(() => { vi.advanceTimersByTime(ms); });
const current = () => screen.getByLabelText(/Testimonial \d of 5/).getAttribute("aria-label");
beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); });

describe("Learner stories", () => {
  it("advances every three seconds and loops from five to one", () => {
    render(<Testimonials />);
    tick(2999); expect(current()).toBe("Testimonial 1 of 5");
    tick(1); expect(current()).toBe("Testimonial 2 of 5");
    tick(9000); expect(current()).toBe("Testimonial 5 of 5");
    tick(3000); expect(current()).toBe("Testimonial 1 of 5");
  });
  it("arrows wrap and restart the timer", () => {
    render(<Testimonials />);
    tick(2000); fireEvent.click(screen.getByRole("button", { name: "Previous testimonial" }));
    expect(current()).toBe("Testimonial 5 of 5");
    tick(1000); expect(current()).toBe("Testimonial 5 of 5");
    tick(2000); expect(current()).toBe("Testimonial 1 of 5");
    fireEvent.click(screen.getByRole("button", { name: "Next testimonial" }));
    expect(current()).toBe("Testimonial 2 of 5");
  });
  it("pauses on hover and resumes after leaving", () => {
    render(<Testimonials />); const card = screen.getByTestId("testimonial-card");
    fireEvent.mouseEnter(card); tick(6000); expect(current()).toBe("Testimonial 1 of 5");
    fireEvent.mouseLeave(card); tick(3000); expect(current()).toBe("Testimonial 2 of 5");
  });
  it("pauses while a keyboard control has focus", () => {
    render(<Testimonials />); const button = screen.getByRole("button", { name: "Next testimonial" });
    fireEvent.focus(button); tick(6000); expect(current()).toBe("Testimonial 1 of 5");
    fireEvent.blur(button, { relatedTarget: document.body }); tick(3000); expect(current()).toBe("Testimonial 2 of 5");
  });
  it("touch pauses rotation and a left swipe advances", () => {
    render(<Testimonials />); const card = screen.getByTestId("testimonial-card");
    fireEvent.touchStart(card, { touches: [{ clientX: 250 }] });
    fireEvent.touchEnd(card, { changedTouches: [{ clientX: 100 }] });
    expect(current()).toBe("Testimonial 2 of 5"); tick(6000); expect(current()).toBe("Testimonial 2 of 5");
  });
  it("the pause control stops rotation", () => {
    render(<Testimonials />); fireEvent.click(screen.getByRole("button", { name: "Pause testimonials" }));
    tick(6000); expect(current()).toBe("Testimonial 1 of 5");
    fireEvent.click(screen.getByRole("button", { name: "Play testimonials" }));
    tick(3000); expect(current()).toBe("Testimonial 2 of 5");
  });
  it("does not autoplay for reduced motion, but arrows still work", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() } as unknown as MediaQueryList);
    render(<Testimonials />); tick(9000); expect(current()).toBe("Testimonial 1 of 5");
    fireEvent.click(screen.getByRole("button", { name: "Next testimonial" })); expect(current()).toBe("Testimonial 2 of 5");
  });
});
