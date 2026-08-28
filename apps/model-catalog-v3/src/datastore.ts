// src/datastore.ts
import { BASE_URL } from "./globals";

export interface Model {
  id: string;
  name: string;
  description: string;
  author?: { name: string }[];
  owner?: { name: string }[];
  species?: string;
  brain_region?: string;
  cell_type?: string;
  model_scope?: string;
  abstraction_level?: string;
}
export interface Test {
  id: string;
  uri: string;
  name: string;
  alias: string;
  implementation_status: string;
  description: string;
  author?: { name: string }[];
  project_id: string;
  cell_type: string;
  brain_region: string;
  species: string;
  description: string;
  date_created: Date;
  old_uuid: string
  data_location?: { name: string }[];
  data_type: string;
  owner?: { name: string }[];
  species?: string;
  brain_region?: string;
  cell_type?: string;
  model_scope?: string;
  abstraction_level?: string;
}

export interface ValidationResult {
  id: string;
  model_id: string;
  score: number;
  passed: boolean;
  timestamp: string;
  status: string;
}
export interface ValidationTestResult {
  id: string;
  test_id: string;
  score: number;
  passed: boolean;
  timestamp: string;
  status: string;
}
const getHeaders = (auth: { token: string }) => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${auth.token}`,
});

export async function getModels(auth: { token: string }): Promise<Model[]> {
  const response = await fetch(`${BASE_URL}/models/?size=100`, {
    headers: getHeaders(auth),
  });
  if (!response.ok) throw new Error("Failed to fetch models");
  return response.json();
}
export async function getTests(auth: { token: string }): Promise<Model[]> {
  const response = await fetch(`${BASE_URL}/tests/?size=100`, {
    headers: getHeaders(auth),
  });
  if (!response.ok) throw new Error("Failed to fetch tests");
  return response.json();
}

export async function getModel(id: string, auth: { token: string }): Promise<Model> {
  const response = await fetch(`${BASE_URL}/models/${id}`, {
    headers: getHeaders(auth),
  });
  if (!response.ok) throw new Error("Failed to fetch model");
  return response.json();
}
export async function getTest(id: string, auth: { token: string }): Promise<Test> {
  const response = await fetch(`${BASE_URL}/tests/${id}`, {
    headers: getHeaders(auth),
  });
  if (!response.ok) throw new Error("Failed to fetch test");
  return response.json();
}
export  async function  getResultsByModel  (modelId: string, auth: { token: string }) : Promise<ValidationResult[]> {
  const url = `${BASE_URL}/results-summary/?model_id=${modelId}&size=100&from_index=0`;
  const response = await fetch(url, {
    headers: getHeaders(auth),
  });
  if (!response.ok) throw new Error("Failed to fetch results summary");
  return response.json();
}

export  async function  getResultsByTest  (testId: string, auth: { token: string }) : Promise<ValidationResult[]> {
  const url = `${BASE_URL}/results-summary/?test_id=${testId}&size=100&from_index=0`;
  const response = await fetch(url, {
    headers: getHeaders(auth),
  });
  if (!response.ok) throw new Error("Failed to fetch results  test summary");
  return response.json();
}
export async function addModel(modelData: Partial<Model>, auth: { token: string }): Promise<Model> {
  const response = await fetch(`${BASE_URL}/models/`, {
    method: "POST",
    headers: getHeaders(auth),
    body: JSON.stringify(modelData),
  });
  if (!response.ok) throw new Error("Failed to create model");
  return response.json();
}
export async function addTest(testData: Partial<Test>, auth: { token: string }): Promise<Test> {
  const response = await fetch(`${BASE_URL}/tests/`, {
    method: "POST",
    headers: getHeaders(auth),
    body: JSON.stringify(modelData),
  });
  if (!response.ok) throw new Error("Failed to create test");
  return response.json();
}

export async function getValidationTestResults(testId: string, auth: { token: string }): Promise<ValidationTestResult[]> {
  const response = await fetch(`${BASE_URL}/results/?test_id=${testId}`, {
    headers: getHeaders(auth),
  });
  if (!response.ok) throw new Error("Failed to fetch validation results");
  return response.json();
}
export async function getValidationResults(modelId: string, auth: { token: string }): Promise<ValidationResult[]> {
  const response = await fetch(`${BASE_URL}/results/?model_id=${modelId}`, {
    headers: getHeaders(auth),
  });
  if (!response.ok) throw new Error("Failed to fetch validation results");
  return response.json();
}
