import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import ModelList from "../../src/routes/model-list";
import { type ScientificModel } from "../../src/types";

const mockModels: ScientificModel[] = [
  {
    id: "abc-123",
    uri: "https://example.com/models/abc-123",
    name: "Hippocampal CA1 pyramidal cell",
    alias: "hca1pc",
    author: [{ family_name: "Scientist", given_name: "Some", orcid: "0000-0000-0000-0000" }],
    owner: [{ family_name: "Scientist", given_name: "Some", orcid: "0000-0000-0000-0000" }],
    project_id: "proj-1",
    organization: "EBRAINS",
    private: false,
    cell_type: "pyramidal cell",
    model_scope: "single cell",
    abstraction_level: "spiking neurons",
    brain_region: "CA1 field of hippocampus",
    species: "Rattus norvegicus",
    description: "A model of a hippocampal CA1 pyramidal cell",
    date_created: "2024-01-01",
    format: ["application/vnd.nest-simulator+python"],
    images: [],
    old_uuid: "",
    instances: [],
    validation_count: 3,
  },
];

describe("ModelList", () => {
  it("shows the loading fallback while data is pending", async () => {
    const Stub = createRoutesStub([
      {
        path: "/models",
        Component: ModelList,
        loader() {
          return { data: new Promise<ScientificModel[]>(() => {}) };
        },
      },
    ]);

    render(<Stub initialEntries={["/models"]} />);

    expect(await screen.findByText("Loading...")).toBeInTheDocument();
  });

  it("renders the ModelTable when data resolves", async () => {
    const Stub = createRoutesStub([
      {
        path: "/models",
        Component: ModelList,
        loader() {
          return { data: Promise.resolve(mockModels) };
        },
      },
    ]);

    render(<Stub initialEntries={["/models"]} />);

    await waitFor(() => {
      expect(screen.getByText("Hippocampal CA1 pyramidal cell")).toBeInTheDocument();
    });
    expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
  });

  it("renders the error element when the promise rejects", async () => {
    const Stub = createRoutesStub([
      {
        path: "/models",
        Component: ModelList,
        loader() {
          const rejected = Promise.reject(new Error("Network failure"));
          rejected.catch(() => {}); // prevent unhandled rejection warning
          return { data: rejected };
        },
      },
    ]);

    render(<Stub initialEntries={["/models"]} />);

    await waitFor(() => {
      expect(screen.getByText("Could not load models")).toBeInTheDocument();
    });
  });
});
