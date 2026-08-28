import axios from 'axios';

export const API_BASE_URL = "https://model-validation-api.apps.ebrains.eu";

export const createApiClient = (token: string) => {
  const client = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });

  return client;
};

export const fetchModels = async (token: string, filters: Record<string, string> = {}) => {
  const client = createApiClient(token);
  const response = await client.get('/models/', { params: filters });
  return response.data;
};

export const fetchModelById = async (token: string, id: string) => {
  const client = createApiClient(token);
  const response = await client.get(`/models/${id}`);
  return response.data;
};

export const checkAliasUnique = async (token: string, alias: string) => {
  if (!alias) return true;
  const client = createApiClient(token);
  try {
    const res = await client.get(`/models/`, { params: { alias } });
    return Array.isArray(res.data) ? res.data.length === 0 : true;
  } catch {
    return true;
  }
};

export const createModel = async (token: string, payload: Partial<AddModelFormState>) => {
  const client = createApiClient(token);
  const response = await client.post('/models/', payload);
  return response.data;
};
