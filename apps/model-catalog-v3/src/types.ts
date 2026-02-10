interface Person {
    family_name: string;
    given_name: string;
    orcid: string;
}

interface ModelInstance {
    id: string;
    uri: string;
    project_id: string;
    version: string;
    description: string;
    parameters: string;
    path: string;
    code_format: string;
    source: string;
    license: string;
    hash: string;
    timestamp: string;
    morphology: string;
    model_id: string;
    alternatives: string;
}

export interface ScientificModel {
    id: string;
    uri: string;
    name: string;
    alias: string;
    author: Person[];
    owner: Person[];
    project_id: string;
    organization: string;
    private: boolean;
    cell_type: string;
    model_scope: string;
    abstraction_level: string;
    brain_region: string;
    species: string;
    description: string;
    date_created: string;
    format: string[];
    images: string[];
    old_uuid: string;
    instances: ModelInstance[];
    validation_count: number;
}