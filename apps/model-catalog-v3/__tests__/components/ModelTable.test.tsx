import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ModelTable from "../../src/components/ModelTable";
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
  {
    id: "def-456",
    uri: "https://example.com/models/def-456",
    name: "Cerebellar granule cell",
    alias: "cgc",
    author: [{ family_name: "Researcher", given_name: "A. Different", orcid: "1000-0000-0000-0000" }],
    owner: [{ family_name: "Researcher", given_name: "A. Different" }],
    project_id: "proj-2",
    organization: "University of Somewhere",
    private: false,
    cell_type: "granule cell",
    model_scope: "single cell",
    abstraction_level: "spiking neurons: biophysical",
    brain_region: "cerebellum",
    species: "Mus musculus",
    description: "A model of a cerebellar granule cell",
    date_created: "2024-02-15",
    format: ["text/x-python"],
    images: [],
    old_uuid: "",
    instances: [],
    validation_count: 1,
  },
];

describe("ModelTable", () => {
  it("renders the table headers", () => {
    render(<ModelTable models={mockModels} />);
    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Species")).toBeInTheDocument();
    expect(screen.getByText("Brain region")).toBeInTheDocument();
    expect(screen.getByText("Cell type")).toBeInTheDocument();
  });

  it("renders a row for each model", () => {
    render(<ModelTable models={mockModels} />);
    const rows = screen.getAllByRole("row");
    // 1 header row + 2 data rows
    expect(rows).toHaveLength(3);
  });

  it("displays model data in the correct columns", () => {
    render(<ModelTable models={mockModels} />);
    expect(screen.getByText("Hippocampal CA1 pyramidal cell")).toBeInTheDocument();
    expect(screen.getByText("Rattus norvegicus")).toBeInTheDocument();
    expect(screen.getByText("CA1 field of hippocampus")).toBeInTheDocument();
    expect(screen.getByText("pyramidal cell")).toBeInTheDocument();

    expect(screen.getByText("Cerebellar granule cell")).toBeInTheDocument();
    expect(screen.getByText("Mus musculus")).toBeInTheDocument();
    expect(screen.getByText("cerebellum")).toBeInTheDocument();
    expect(screen.getByText("granule cell")).toBeInTheDocument();
  });

  it("renders an empty table when given no models", () => {
    render(<ModelTable models={[]} />);
    const rows = screen.getAllByRole("row");
    // only the header row
    expect(rows).toHaveLength(1);
  });
});
