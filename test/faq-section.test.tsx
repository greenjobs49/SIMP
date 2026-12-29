import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { FaqSection } from "@/components/HomePage.jsx";

afterEach(() => {
  cleanup();
});

describe("FAQ section", () => {
  it("renders all ten questions with only the first answer open", () => {
    render(<FaqSection />);

    expect(screen.getByRole("heading", { name: "Frequently Asked Questions" })).toBeVisible();
    expect(screen.getAllByRole("button")).toHaveLength(10);
    expect(
      screen.getByRole("button", { name: "What is Solar Is My Passion?" }),
    ).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("button", { name: "Which training programmes do you offer?" }),
    ).toHaveAttribute("aria-expanded", "false");
  });

  it("opens one answer at a time and allows an answer to collapse", () => {
    render(<FaqSection />);
    const first = screen.getByRole("button", {
      name: "What is Solar Is My Passion?",
    });
    const second = screen.getByRole("button", {
      name: "Which training programmes do you offer?",
    });

    fireEvent.click(second);
    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.getByText(
        "Our main programmes are Solar Business Training, MW Solar Training, BESS Training and Practical Solar Training.",
      ),
    ).toBeVisible();

    fireEvent.click(second);
    expect(second).toHaveAttribute("aria-expanded", "false");
  });

  it("moves between questions with the keyboard", () => {
    render(<FaqSection />);
    const first = screen.getByRole("button", {
      name: "What is Solar Is My Passion?",
    });
    const second = screen.getByRole("button", {
      name: "Which training programmes do you offer?",
    });

    first.focus();
    fireEvent.keyDown(first, { key: "ArrowDown" });
    expect(second).toHaveFocus();
    fireEvent.keyDown(second, { key: "ArrowUp" });
    expect(first).toHaveFocus();
  });

  it("links GreenJobs to the external job portal in a new tab", () => {
    render(<FaqSection />);
    fireEvent.click(screen.getByRole("button", { name: "What is GreenJobs?" }));

    const link = screen.getByRole("link", { name: "jobs.solarismypassion.com" });
    expect(link).toHaveAttribute("href", "https://jobs.solarismypassion.com");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer");
  });
});
