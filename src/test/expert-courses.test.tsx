import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ExpertCourses } from "@/components/ExpertCourses";

afterEach(cleanup);

describe("Expert solar courses", () => {
  it("renders all ten courses in the accessible group", () => {
    render(<ExpertCourses />);
    expect(screen.getByRole("heading", { name: "Expert Solar Courses" })).toBeInTheDocument();
    expect(screen.getByTestId("expert-courses-group").children).toHaveLength(10);
    expect(
      within(screen.getByTestId("expert-courses-group")).getByText("Off-Grid and Hybrid Systems"),
    ).toBeInTheDocument();
  });

  it("pauses during touch and resumes when the touch ends", () => {
    render(<ExpertCourses />);
    const section = screen.getByRole("region", { name: "Expert Solar Courses" });
    const viewport = screen.getByTestId("expert-courses-viewport");
    fireEvent.touchStart(viewport);
    expect(section).toHaveAttribute("data-touch-paused", "true");
    fireEvent.touchEnd(viewport);
    expect(section).toHaveAttribute("data-touch-paused", "false");
  });
});
