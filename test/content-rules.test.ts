import { describe, expect, it } from "vitest";
import { applyStaffRules, decodeEntities, slugify } from "@/lib/content-rules";

describe("who can publish", () => {
  it("holds an editor's published post for review", () => {
    expect(applyStaffRules({ status: "published" as const }, "editor", false).status).toBe("pending");
  });
  it("lets a Super Admin publish", () => {
    expect(applyStaffRules({ status: "published" as const }, "superadmin", false).status).toBe("published");
  });
  it("lets editors publish once that is switched on", () => {
    expect(applyStaffRules({ status: "published" as const }, "editor", true).status).toBe("published");
  });
  it("keeps editors to posts", () => {
    expect(applyStaffRules({ type: "page" as const }, "editor", false).type).toBe("post");
    expect(applyStaffRules({ type: "page" as const }, "superadmin", false).type).toBe("page");
  });
});

describe("text helpers", () => {
  it("builds web addresses from titles", () => {
    expect(slugify("  Solar Inverter Price in India! ")).toBe("solar-inverter-price-in-india");
  });
  it("turns WordPress codes back into text", () => {
    expect(decodeEntities("Jobs &amp; Training &#8211; 2026")).toBe("Jobs & Training – 2026");
  });
});
