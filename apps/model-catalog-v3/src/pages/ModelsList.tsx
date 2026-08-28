// src/pages/ModelsList.tsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getModels } from "../datastore";
import type { Model } from "../datastore";

export default function ModelsList({ auth }: { auth: { token: string } }) {
  const [models, setModels] = useState<Model[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getModels(auth)
      .then(setModels)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [auth]);

  const filteredModels = models.filter(
    (m) =>
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <h2>Brain Models</h2>
        <Link to="/models/add" className="ebrains-btn-primary">
          + Add New Model
        </Link>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <input
          type="text"
          className="ebrains-input"
          placeholder="Filter models by name, ID, or description..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {loading ? (
        <div>Loading EBRAINS models...</div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.5rem" }}>
          {filteredModels.map((model) => (
            <div key={model.id} className="ebrains-card">
              <span className="ebrains-badge">{model.species || "Brain Model"}</span>
              <h3 style={{ margin: "0.5rem 0", color: "var(--ebrains-teal)" }}>{model.name}</h3>
              <p style={{ fontSize: "0.85rem", color: "#666" }}>ID: {model.id}</p>
              <p style={{ height: "3em", overflow: "hidden", textOverflow: "ellipsis" }}>{model.description}</p>
              <Link to={`/models/${model.id}`} className="ebrains-btn-primary" style={{ marginTop: "1rem" }}>
                View Model Detail
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
