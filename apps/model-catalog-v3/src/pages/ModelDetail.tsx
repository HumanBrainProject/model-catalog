// src/pages/ModelDetail.tsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getModel } from "../datastore";
import type { Model } from "../datastore";

export default function ModelDetail({ auth }: { auth: { token: string } }) {
  const { id } = useParams<{ id: string }>();
  const [model, setModel] = useState<Model | null>(null);

  useEffect(() => {
    if (id) {
      getModel(id, auth).then(setModel).catch(console.error);
    }
  }, [id,auth]);

  if (!model) return <div style={{ padding: "2rem" }}>Loading model metadata...</div>;

  return (
    <div>
      <Link to="/models" style={{ color: "var(--ebrains-teal)", textDecoration: "none", marginBottom: "1rem", display: "inline-block" }}>
        &larr; Back to Model Catalog
      </Link>
      <div className="ebrains-card">
        <h2>{model.name}</h2>
        <p style={{ color: "#666" }}>ID: {model.id}</p>
        <hr style={{ border: "0", borderTop: "1px solid var(--ebrains-border)", margin: "1rem 0" }} />
        <p>{model.description}</p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginTop: "1.5rem" }}>
          <div><strong>Species:</strong> {model.species || "N/A"}</div>
          <div><strong>Brain Region:</strong> {model.brain_region || "N/A"}</div>
          <div><strong>Cell Type:</strong> {model.cell_type || "N/A"}</div>
          <div><strong>Scope:</strong> {model.model_scope || "N/A"}</div>
        </div>

        <div style={{ marginTop: "2rem" }}>
          <Link to={`/models/result?id=${model.id}`} className="ebrains-btn-primary">
            View Validation Results
          </Link>
        </div>
      </div>
    </div>
  );
}
