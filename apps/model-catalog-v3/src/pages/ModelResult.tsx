// src/pages/ModelResult.tsx
import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { getValidationResults } from "../datastore";
import type { ValidationResult } from "../datastore";

export default function ModelResult({ auth }: { auth: { token: string } }) {
  const [searchParams] = useSearchParams();
  const modelId = searchParams.get("id");
  const [results, setResults] = useState<ValidationResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (modelId) {
      getValidationResults(modelId, auth)
        .then(setResults)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [modelId, auth]);

  return (
    <div>
      <Link to={`/models/${modelId}`} style={{ color: "var(--ebrains-teal)", textDecoration: "none" }}>
        &larr; Back to Model
      </Link>
      <h2 style={{ marginTop: "1rem" }}>Summary of Validation Results</h2>

      {loading ? (
        <div>Loading validation scores...</div>
      ) : results.length === 0 ? (
        <div className="ebrains-card">No validation results recorded for this model.</div>
      ) : (
        <div className="ebrains-card">
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid var(--ebrains-border)", textAlign: "left" }}>
                <th style={{ padding: "0.5rem" }}>Result ID</th>
                <th style={{ padding: "0.5rem" }}>Score</th>
                <th style={{ padding: "0.5rem" }}>Status</th>
                <th style={{ padding: "0.5rem" }}>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {results.map((res) => (
                <tr key={res.id} style={{ borderBottom: "1px solid var(--ebrains-border)" }}>
                  <td style={{ padding: "0.5rem" }}>{res.id}</td>
                  <td style={{ padding: "0.5rem" }}>{res.score}</td>
                  <td style={{ padding: "0.5rem", color: res.passed ? "green" : "red" }}>
                    {res.passed ? "PASSED" : "FAILED"}
                  </td>
                  <td style={{ padding: "0.5rem" }}>{new Date(res.timestamp).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
