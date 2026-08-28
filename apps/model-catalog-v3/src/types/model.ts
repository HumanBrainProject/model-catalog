export interface AuthContext {
  token: string;
}

export interface ModelInstance {
  id?: string;
  version: string;
  description: string;
  parameters: string | null;
  morphology: string;
  source: string;
  code_format: string;
  license: string;
}

export interface ModelData {
  id: string;
  name: string;
  alias: string;
  author: Array<{ given_name: string; family_name: string }> | string[];
  owner: Array<{ given_name: string; family_name: string }> | string[];
  project_id: string;
  description: string;
  species: string;
  brain_region: string;
  cell_type: string;
  model_scope: string;
  abstraction_level: string;
  organization: string;
  instances: ModelInstance[];
}

export interface FilterValues {
  species?: string[];
  brain_region?: string[];
  cell_type?: string[];
  model_scope?: string[];
  abstraction_level?: string[];
  organization?: string[];
  code_format?: string[];
  license?: string[];
}

export interface AddModelFormState {
  errorAddModel: string | null;
  isAliasNotUnique: boolean;
  aliasLoading: boolean;
  name: string;
  alias: string;
  author: any[];
  owner: any[];
  project_id: string;
  description: string;
  species: string;
  brain_region: string;
  cell_type: string;
  model_scope: string;
  abstraction_level: string;
  organization: string;
  instances: ModelInstance[];
  auth: AuthContext;
  filters: Record<string, any>;
  validFilterValues: FilterValues;
  loading: boolean;
  projects: string[];
}
