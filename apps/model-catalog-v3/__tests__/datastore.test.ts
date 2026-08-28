import { describe, it, expect, vi, beforeEach } from "vitest";
import { getModelLoader } from "../src/datastore";

const mockModels = [
  {
    id: "1",
    name: "Model A",
    species: "Mus musculus",
    brain_region: "CA1 field of hippocampus",
    cell_type: "pyramidal cell",
  },
  {
    id: "2",
    name: "Model B",
    species: "Rattus norvegicus",
    brain_region: "cerebral cortex",
    cell_type: "interneuron",
  },
];

beforeEach(() => {
  vi.restoreAllMocks();
});

describe("getModelLoader", () => {
  it("returns a loader function", () => {
    const loader = getModelLoader();
    expect(typeof loader).toBe("function");
  });

  it("fetches models from the API and returns them", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      status: 200,
      json: () => Promise.resolve(mockModels),
    } as Response);

    const loader = getModelLoader();
    const result = loader();

    expect(fetch).toHaveBeenCalledWith("https://model-validation-api.apps.ebrains.eu/models/?size=10", {});
    expect(result.data).toBeInstanceOf(Promise);
    await expect(result.data).resolves.toEqual(mockModels);
  });

  it("throws an error on 401 response", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      status: 401,
      json: () => Promise.resolve({}),
    } as Response);

    const loader = getModelLoader();
    const result = loader();
    await expect(result.data).rejects.toThrow("Invalid token");
  });
});
