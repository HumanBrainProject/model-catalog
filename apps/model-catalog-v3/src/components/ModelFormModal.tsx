import React, { useState } from 'react';
import { AddModelFormState, AuthContext } from '../types/model';
import { checkAliasUnique, createModel } from '../api/client';
import { X, Loader2 } from 'lucide-react';

interface Props {
  auth: AuthContext;
  sourceData?: Partial<AddModelFormState>;
  onClose: () => void;
  onSuccess: () => void;
}

export const ModelFormModal: React.FC<Props> = ({ auth, sourceData = {}, onClose, onSuccess }) => {
  // Flat state handling per requirement to avoid performance issues with nested objects
  const [formState, setFormState] = useState<AddModelFormState>({
    errorAddModel: null,
    isAliasNotUnique: false,
    aliasLoading: false,
    name: sourceData.name || "",
    alias: sourceData.alias || "",
    author: sourceData.author || [],
    owner: sourceData.owner || [],
    project_id: sourceData.project_id || "",
    description: sourceData.description || "",
    species: sourceData.species || "",
    brain_region: sourceData.brain_region || "",
    cell_type: sourceData.cell_type || "",
    model_scope: sourceData.model_scope || "",
    abstraction_level: sourceData.abstraction_level || "",
    organization: sourceData.organization || "",
    instances: [
      {
        version: sourceData.instances?.[0]?.version || "1.0",
        description: sourceData.instances?.[0]?.description || "",
        parameters: sourceData.instances?.[0]?.parameters || null,
        morphology: sourceData.instances?.[0]?.morphology || "",
        source: sourceData.instances?.[0]?.source || "",
        code_format: sourceData.instances?.[0]?.code_format || "",
        license: sourceData.instances?.[0]?.license || "",
      },
    ],
    auth: auth,
    filters: {},
    validFilterValues: {},
    loading: false,
    projects: [],
  });

  const handleAliasChange = async (aliasVal: string) => {
    setFormState(prev => ({ ...prev, alias: aliasVal, aliasLoading: true }));
    const isUnique = await checkAliasUnique(auth.token, aliasVal);
    setFormState(prev => ({
      ...prev,
      isAliasNotUnique: !isUnique,
      aliasLoading: false
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formState.isAliasNotUnique) return;

    setFormState(prev => ({ ...prev, loading: true, errorAddModel: null }));
    try {
      await createModel(auth.token, {
        name: formState.name,
        alias: formState.alias,
        description: formState.description,
        species: formState.species,
        brain_region: formState.brain_region,
        cell_type: formState.cell_type,
        model_scope: formState.model_scope,
        abstraction_level: formState.abstraction_level,
        organization: formState.organization,
        instances: formState.instances
      });
      onSuccess();
      onClose();
    } catch (err: any) {
      setFormState(prev => ({
        ...prev,
        loading: false,
        errorAddModel: err?.response?.data?.detail || err.message || "Failed to create model"
      }));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl overflow-hidden border border-gray-200 my-8">
        <div className="bg-[#1b2a4a] text-white px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold tracking-tight">Add New Model</h2>
          <button onClick={onClose} className="hover:opacity-75 transition-opacity">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {formState.errorAddModel && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded">
              {formState.errorAddModel}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Model Name *</label>
              <input
                type="text"
                required
                value={formState.name}
                onChange={e => setFormState({ ...formState, name: e.target.value })}
                className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-[#007b85] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Alias</label>
              <input
                type="text"
                value={formState.alias}
                onChange={e => handleAliasChange(e.target.value)}
                className={`w-full px-3 py-2 border rounded focus:ring-2 focus:outline-none ${
                  formState.isAliasNotUnique ? 'border-red-500 ring-red-200' : 'focus:ring-[#007b85]'
                }`}
              />
              {formState.aliasLoading && <p className="text-xs text-gray-500 mt-1">Checking alias...</p>}
              {formState.isAliasNotUnique && <p className="text-xs text-red-500 mt-1">Alias must be unique!</p>}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Description</label>
            <textarea
              rows={3}
              value={formState.description}
              onChange={e => setFormState({ ...formState, description: e.target.value })}
              className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-[#007b85] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Species</label>
              <input
                type="text"
                value={formState.species}
                onChange={e => setFormState({ ...formState, species: e.target.value })}
                className="w-full px-3 py-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Brain Region</label>
              <input
                type="text"
                value={formState.brain_region}
                onChange={e => setFormState({ ...formState, brain_region: e.target.value })}
                className="w-full px-3 py-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Cell Type</label>
              <input
                type="text"
                value={formState.cell_type}
                onChange={e => setFormState({ ...formState, cell_type: e.target.value })}
                className="w-full px-3 py-2 border rounded"
              />
            </div>
          </div>

          <div className="pt-4 border-t flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border text-gray-700 rounded hover:bg-gray-50 text-sm font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={formState.loading || formState.isAliasNotUnique}
              className="px-4 py-2 bg-[#007b85] text-white rounded hover:bg-[#00626a] text-sm font-medium flex items-center gap-2 disabled:opacity-50"
            >
              {formState.loading && <Loader2 className="w-4 h-4 animate-spin" />}
              Save Model
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
