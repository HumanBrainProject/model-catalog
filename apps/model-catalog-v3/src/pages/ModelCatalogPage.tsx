import React, { useState, useEffect } from 'react';
import { apiClient } from '../api/client';
import { ModelQueryFilters } from '../types/model';

export const ModelCatalogPage: React.FC = () => {
  const [models, setModels] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<ModelQueryFilters>({
    species: '',
    brain_region: '',
    cell_type: '',
    model_scope: '',
    search: '',
  });

  const getResults = async () => {
    setLoading(true);
    try {
      // Build query string based on active filters
      const params = new URLSearchParams();
      if (filters.species) params.append('species', filters.species);
      if (filters.brain_region) params.append('brain_region', filters.brain_region);
      if (filters.cell_type) params.append('cell_type', filters.cell_type);
      if (filters.model_scope) params.append('model_scope', filters.model_scope);
      if (filters.search) params.append('q', filters.search);

      const response = await apiClient.get(`/models/?${params.toString()}`);
      setModels(response.data);
    } catch (err) {
      console.error('Failed to fetch models', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getResults();
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>EBRAINS Model Catalog</h2>
      
      {/* Search & Filter Bar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        <input 
          placeholder="Search by keyword..." 
          value={filters.search} 
          onChange={(e) => setFilters({ ...filters, search: e.target.value })} 
        />
        <input 
          placeholder="Species" 
          value={filters.species} 
          onChange={(e) => setFilters({ ...filters, species: e.target.value })} 
        />
        <input 
          placeholder="Brain Region" 
          value={filters.brain_region} 
          onChange={(e) => setFilters({ ...filters, brain_region: e.target.value })} 
        />
        <input 
          placeholder="Cell Type" 
          value={filters.cell_type} 
          onChange={(e) => setFilters({ ...filters, cell_type: e.target.value })} 
        />
        <button onClick={getResults}>Filter Results</button>
      </div>

      {/* Model Grid */}
      {loading ? (
        <p>Loading models...</p>
      ) : (
        <div style={{ display: 'grid', gap: '1rem' }}>
          {models.map((model) => (
            <div key={model.id} style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1rem' }}>
              <h3>{model.name} {model.alias && `(${model.alias})`}</h3>
              <p>{model.description}</p>
              <small>Species: {model.species || 'N/A'} | Region: {model.brain_region || 'N/A'}</small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
