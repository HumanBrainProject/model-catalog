// src/pages/ModelsList.tsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTests } from "../datastore";
import type { Test } from "../datastore";

export default function TestsList({ auth }: { auth: { token: string } }) {
  const [tests, setTests] = useState<Test[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTests(auth)
      .then(setTests)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [auth]);

  const filteredTests = tests.filter(
    (m) =>
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <h2>Brain Tests</h2>
        <Link to="/tests/add" className="ebrains-btn-primary">
          + Add New Test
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
        <div>Loading EBRAINS tests...</div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.5rem" }}>
          {filteredTests.map((test) => (
            <div key={test.id} className="ebrains-card">
              <span className="ebrains-badge">{test.species || "Brain Model"}</span>
              <h3 style={{ margin: "0.5rem 0", color: "var(--ebrains-teal)" }}>{test.name}</h3>
              <p style={{ fontSize: "0.85rem", color: "#666" }}>ID: {test.id}</p>
              <p style={{ height: "3em", overflow: "hidden", textOverflow: "ellipsis" }}>{test.description}</p>
                <Link to={`/tests/${test.id}`} className="ebrains-btn-primary" style={{ marginTop: "1rem" }}>
                View Test Detail
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
