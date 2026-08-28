import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "../../src/routes/home";

describe("Home", () => {
  it("renders the home page text", () => {
    render(<Home />);
    expect(screen.getByText("This is the home page...")).toBeInTheDocument();
  });

  it("has a link to the models page", () => {
    render(<Home />);
    const link = screen.getByRole("link", { name: /list of models/i });
    expect(link).toHaveAttribute("href", "/models/");
  });
});
