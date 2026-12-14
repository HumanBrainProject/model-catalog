import React from "react";
import { fireEvent, screen } from "@testing-library/react";
import { renderWithProviders } from "./helpers/renderWithProviders";
import { mockModel, mockTest } from "./helpers/fixtures";
import RequestPublication from "../RequestPublication";

const privateModel = { ...mockModel, private: true };

// With an href, the MUI Button renders as a link rather than a button.
function composeLink() {
    return screen.getByText(/compose e-mail/i).closest("a, button");
}

function openDialog() {
    fireEvent.click(
        screen.getByRole("button", { name: /request publication of model/i })
    );
}

describe("RequestPublication", () => {
    it("renders nothing when show is false", () => {
        renderWithProviders(
            <RequestPublication kind="model" data={privateModel} show={false} />
        );
        expect(
            screen.queryByRole("button", { name: /request publication/i })
        ).not.toBeInTheDocument();
    });

    it("only enables the e-mail link once both confirmations are ticked", () => {
        renderWithProviders(
            <RequestPublication kind="model" data={privateModel} show={true} />
        );
        openDialog();
        const compose = composeLink();
        expect(compose).toHaveAttribute("aria-disabled", "true");
        fireEvent.click(screen.getByLabelText(/publicly accessible/i));
        fireEvent.click(screen.getByLabelText(/open licence/i));
        const link = composeLink();
        expect(link).not.toHaveAttribute("aria-disabled", "true");
        expect(link.getAttribute("href")).toMatch(/^mailto:support@ebrains\.eu\?subject=/);
        expect(decodeURIComponent(link.getAttribute("href"))).toContain(
            "I do not need a DOI"
        );
    });

    it("adds the DOI request to the e-mail when ticked", () => {
        renderWithProviders(
            <RequestPublication kind="model" data={privateModel} show={true} />
        );
        openDialog();
        fireEvent.click(screen.getByLabelText(/publicly accessible/i));
        fireEvent.click(screen.getByLabelText(/open licence/i));
        fireEvent.click(screen.getByLabelText(/DOI/));
        const link = composeLink();
        expect(decodeURIComponent(link.getAttribute("href"))).toContain(
            "I would like a DOI"
        );
    });

    it("warns when versions lack a code location or licence", () => {
        const model = {
            ...privateModel,
            instances: [{ version: "0.1", source: "", license: null }],
        };
        renderWithProviders(
            <RequestPublication kind="model" data={model} show={true} />
        );
        openDialog();
        expect(
            screen.getByText(/One version of this model has no code location or licence/)
        ).toBeInTheDocument();
    });

    it("offers no DOI for tests", () => {
        renderWithProviders(
            <RequestPublication
                kind="test"
                data={{ ...mockTest, private: true }}
                show={true}
            />
        );
        fireEvent.click(
            screen.getByRole("button", { name: /request publication of test/i })
        );
        expect(screen.queryByLabelText(/DOI/)).not.toBeInTheDocument();
        expect(decodeURIComponent(composeLink().getAttribute("href"))).not.toContain("DOI");
    });
});
