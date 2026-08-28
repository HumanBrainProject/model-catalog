// src/pages/ModelResult.tsx
import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { getValidationTestResults } from "../datastore";
import type { ValidationTestResult } from "../datastore";

export default function TestResult({ auth }: { auth: { token: string } }) {
  const [searchParams] = useSearchParams();
  const testId = searchParams.get("id");
  const [results, setResults] = useState<ValidationTestResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (testId) {
      getValidationTestResults(testId, auth)
        .then(setResults)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [testId, auth]);

  return (
    <div>
      <Link to={`/tests/${testId}`} style={{ color: "var(--ebrains-teal)", textDecoration: "none" }}>
        &larr; Back to  Test Model
      </Link>
      <h2 style={{ marginTop: "1rem" }}>Summary of Validation Test Results</h2>

      {loading ? (
        <div>Loading validation scores...</div>
      ) : results.length === 0 ? (
        <div className="ebrains-card">No validation test results recorded for this test.</div>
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
