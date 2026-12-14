import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import PageHeader from "../../src/components/PageHeader";

describe("PageHeader", () => {
  it("renders the heading text", () => {
    render(<PageHeader />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("EBRAINS Model Catalog v3 (alpha)");
  });
});
