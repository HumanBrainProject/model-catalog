import { PUBLICATION_REQUEST_ADDRESS } from "../globals";
import {
    MAX_VERSIONS_LISTED,
    buildPublicationRequest,
    catalogLink,
    mailtoUrl,
    versionsMissingInformation,
} from "../publicationRequest";
import { mockModel, mockModelInstance, mockTest } from "./helpers/fixtures";

const link = "https://model-catalog.example.org/#model_id.abc";

describe("catalogLink", () => {
    it("links to the entry in the current deployment", () => {
        const location = {
            origin: "https://model-catalog.example.org",
            pathname: "/",
        };
        expect(catalogLink("model", "abc", location)).toBe(
            "https://model-catalog.example.org/#model_id.abc"
        );
        expect(catalogLink("test", "def", location)).toBe(
            "https://model-catalog.example.org/#test_id.def"
        );
    });
});

describe("buildPublicationRequest", () => {
    it("addresses a model request to EBRAINS support with its details", () => {
        const req = buildPublicationRequest("model", mockModel, {
            requestDoi: false,
            link,
        });
        expect(req.to).toBe(PUBLICATION_REQUEST_ADDRESS);
        expect(req.subject).toContain(`model "${mockModel.name}"`);
        expect(req.body).toContain(`ID: ${mockModel.id}`);
        expect(req.body).toContain(`Alias: ${mockModel.alias}`);
        expect(req.body).toContain(`Link: ${link}`);
        expect(req.body).toContain(`Collab: ${mockModel.project_id}`);
        expect(req.body).toContain("Custodians: ");
        expect(req.body).toContain(
            `- ${mockModelInstance.version}: code at ${mockModelInstance.source}, licence ${mockModelInstance.license}`
        );
        expect(req.body).toContain("I do not need a DOI");
        expect(req.body).toContain("\r\n");
    });

    it("includes the DOI request when asked for", () => {
        const req = buildPublicationRequest("model", mockModel, {
            requestDoi: true,
            link,
        });
        expect(req.body).toContain("I would like a DOI");
    });

    it("describes test versions by repository and path", () => {
        const req = buildPublicationRequest("test", mockTest, {
            requestDoi: true,
            link,
        });
        expect(req.subject).toContain(`validation test "${mockTest.name}"`);
        const inst = mockTest.instances[0];
        expect(req.body).toContain(
            `- ${inst.version}: code at ${inst.repository}, path ${inst.path}`
        );
        expect(req.body).not.toContain("Custodians:");
        expect(req.body).not.toContain("DOI");
    });

    it("marks missing information and missing versions", () => {
        const model = {
            ...mockModel,
            alias: null,
            instances: [{ version: "0.1", source: null, license: null }],
        };
        const req = buildPublicationRequest("model", model, {
            requestDoi: false,
            link,
        });
        expect(req.body).not.toContain("Alias:");
        expect(req.body).toContain(
            "- 0.1: code at (not given), licence (not given)"
        );
        const empty = buildPublicationRequest(
            "model",
            { ...mockModel, instances: [] },
            { requestDoi: false, link }
        );
        expect(empty.body).toContain("Versions:\r\n(none)");
    });

    it("lists at most MAX_VERSIONS_LISTED versions", () => {
        const instances = Array.from({ length: MAX_VERSIONS_LISTED + 3 }, (_, i) => ({
            version: `v${i}`,
            source: "https://example.com/code",
            license: "MIT License",
        }));
        const req = buildPublicationRequest(
            "model",
            { ...mockModel, instances },
            { requestDoi: false, link }
        );
        expect(req.body).toContain(`- v${MAX_VERSIONS_LISTED - 1}:`);
        expect(req.body).not.toContain(`- v${MAX_VERSIONS_LISTED}:`);
        expect(req.body).toContain("... and 3 more");
    });
});

describe("versionsMissingInformation", () => {
    it("finds model versions without code location or licence", () => {
        const model = {
            instances: [
                { version: "1", source: "a", license: "MIT License" },
                { version: "2", source: "", license: "MIT License" },
                { version: "3", source: "a", license: null },
            ],
        };
        expect(
            versionsMissingInformation("model", model).map((i) => i.version)
        ).toEqual(["2", "3"]);
    });

    it("finds test versions without a repository", () => {
        const test = {
            instances: [
                { version: "1", repository: "a" },
                { version: "2", repository: null },
            ],
        };
        expect(
            versionsMissingInformation("test", test).map((i) => i.version)
        ).toEqual(["2"]);
    });
});

describe("mailtoUrl", () => {
    it("encodes subject and body", () => {
        const url = mailtoUrl({
            to: "support@ebrains.eu",
            subject: 'a "b" & c',
            body: "line 1\r\nline 2",
        });
        expect(url).toBe(
            "mailto:support@ebrains.eu?subject=a%20%22b%22%20%26%20c&body=line%201%0D%0Aline%202"
        );
    });
});
