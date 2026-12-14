// Builds the e-mail with which the owner of a private model or validation test
// asks the EBRAINS curation team to make it public. The request is sent from
// the user's own mail client, so that it arrives at EBRAINS Support as a ticket
// in their name, and the quality-control check can take place in that ticket.

import { PUBLICATION_REQUEST_ADDRESS } from "./globals";
import { formatAuthors } from "./utils";

// Some mail clients truncate or refuse very long mailto: links, so long lists
// of versions are cut short; the curators can follow the link for the rest.
export const MAX_VERSIONS_LISTED = 10;

const NOT_GIVEN = "(not given)";

export function catalogLink(kind, id, location = window.location) {
    return `${location.origin}${location.pathname}#${kind}_id.${id}`;
}

function describeVersion(kind, instance) {
    if (kind === "model") {
        return (
            `- ${instance.version}: code at ${instance.source || NOT_GIVEN},` +
            ` licence ${instance.license || NOT_GIVEN}`
        );
    } else {
        return (
            `- ${instance.version}: code at ${instance.repository || NOT_GIVEN},` +
            ` path ${instance.path || NOT_GIVEN}`
        );
    }
}

export function versionsMissingInformation(kind, data) {
    const instances = data.instances || [];
    if (kind === "model") {
        return instances.filter((inst) => !inst.source || !inst.license);
    } else {
        return instances.filter((inst) => !inst.repository);
    }
}

export function buildPublicationRequest(kind, data, options) {
    const { requestDoi, link } = options;
    const label = kind === "model" ? "model" : "validation test";
    const instances = data.instances || [];

    const lines = [
        "Dear EBRAINS curation team,",
        "",
        `I would like the following ${label} in the EBRAINS Model Catalog to be made public.`,
        "",
        `Name: ${data.name}`,
        `ID: ${data.id}`,
    ];
    if (data.alias) {
        lines.push(`Alias: ${data.alias}`);
    }
    lines.push(`Link: ${link}`);
    if (data.project_id) {
        lines.push(`Collab: ${data.project_id}`);
    }
    lines.push(`Authors: ${formatAuthors(data.author) || NOT_GIVEN}`);
    if (kind === "model") {
        lines.push(`Custodians: ${formatAuthors(data.owner) || NOT_GIVEN}`);
    }

    lines.push("", "Versions:");
    if (instances.length === 0) {
        lines.push("(none)");
    }
    for (const instance of instances.slice(0, MAX_VERSIONS_LISTED)) {
        lines.push(describeVersion(kind, instance));
    }
    if (instances.length > MAX_VERSIONS_LISTED) {
        lines.push(
            `... and ${instances.length - MAX_VERSIONS_LISTED} more (see the link above)`
        );
    }

    lines.push(
        "",
        "I confirm that the code for each version is publicly accessible, and is released under an open licence.",
        ""
    );
    // DOIs can at present be assigned only to models, not to validation tests.
    if (kind === "model") {
        lines.push(
            requestDoi
                ? "I would like a DOI (digital object identifier) to be assigned to this model."
                : "I do not need a DOI for this model.",
            ""
        );
    }
    lines.push(
        "Additional information:",
        "",
        "",
        "Best regards,",
        ""
    );

    return {
        to: PUBLICATION_REQUEST_ADDRESS,
        subject: `Model Catalog: request to make ${label} "${data.name}" public`,
        body: lines.join("\r\n"),
    };
}

export function mailtoUrl({ to, subject, body }) {
    return (
        `mailto:${to}` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`
    );
}
