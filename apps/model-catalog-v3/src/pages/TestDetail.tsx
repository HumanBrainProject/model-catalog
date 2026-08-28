// src/pages/ModelDetail.tsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getTest } from "../datastore";
import type { Test } from "../datastore";

export default function ModelDetail({ auth }: { auth: { token: string } }) {
  const { id } = useParams<{ id: string }>();
  const [test, setTest] = useState<Test | null>(null);

  useEffect(() => {
    if (id) {
      getTest(id, auth).then(setTest).catch(console.error);
    }
  }, [id,auth]);

  if (!test) return <div style={{ padding: "2rem" }}>Loading Test metadata...</div>;

  return (
    <div>
      <Link to="/tests" style={{ color: "var(--ebrains-teal)", textDecoration: "none", marginBottom: "1rem", display: "inline-block" }}>
        &larr; Back to Test Catalog
      </Link>
      <div className="ebrains-card">
        <h2>{test.name}</h2>
        <p style={{ color: "#666" }}>ID: {test.id}</p>
        <hr style={{ border: "0", borderTop: "1px solid var(--ebrains-border)", margin: "1rem 0" }} />
        <p>{test.description}</p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginTop: "1.5rem" }}>
          <div><strong>Species:</strong> {test.species || "N/A"}</div>
          <div><strong>Brain Region:</strong> {test.brain_region || "N/A"}</div>
          <div><strong>Cell Type:</strong> {test.cell_type || "N/A"}</div>
          <div><strong>Scope:</strong> {test.model_scope || "N/A"}</div>
        </div>

        <div style={{ marginTop: "2rem" }}>
          <Link to={`/tests/result?id=${test.id}`} className="ebrains-btn-primary">
            View Validation Test Results
          </Link>
        </div>
      </div>
    </div>
  );
}
