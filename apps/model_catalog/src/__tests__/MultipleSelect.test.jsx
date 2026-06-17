import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MultipleSelect from "../MultipleSelect";

describe("MultipleSelect", () => {
    const defaultProps = {
        label: "species",
        itemNames: ["Mouse", "Rat", "Human"],
        value: [],
        handleChange: vi.fn(),
    };

    afterEach(() => {
        vi.clearAllMocks();
    });

    it("renders with the formatted label", () => {
        render(<MultipleSelect {...defaultProps} />);
        expect(screen.getByLabelText("Species")).toBeInTheDocument();
    });

    it("renders all options when the input is opened", async () => {
        render(<MultipleSelect {...defaultProps} />);
        await userEvent.click(screen.getByLabelText("Species"));
        expect(screen.getByText("Mouse")).toBeInTheDocument();
        expect(screen.getByText("Rat")).toBeInTheDocument();
        expect(screen.getByText("Human")).toBeInTheDocument();
    });

    it("displays selected values as chips", () => {
        render(<MultipleSelect {...defaultProps} value={["Mouse", "Rat"]} />);
        expect(screen.getByText("Mouse")).toBeInTheDocument();
        expect(screen.getByText("Rat")).toBeInTheDocument();
    });

    it("calls handleChange with correct shape when an option is selected", async () => {
        render(<MultipleSelect {...defaultProps} />);
        await userEvent.click(screen.getByLabelText("Species"));
        await userEvent.click(screen.getByText("Mouse"));
        expect(defaultProps.handleChange).toHaveBeenCalledWith({
            target: { name: "species", value: ["Mouse"] },
        });
    });

    it("filters visible options when typing in the input", async () => {
        render(<MultipleSelect {...defaultProps} />);
        await userEvent.type(screen.getByLabelText("Species"), "mo");
        expect(screen.getByText("Mouse")).toBeInTheDocument();
        expect(screen.queryByText("Rat")).not.toBeInTheDocument();
        expect(screen.queryByText("Human")).not.toBeInTheDocument();
    });
});
