
// src/pages/TestDetail.tsx

import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getTest } from "../datastore";
import type { Test } from "../datastore";

/* ======================================================
   TYPES
====================================================== */

type Props = {
  auth: {
    token: string;
  };
};

// Structure d'une version du test
type TestInstance = {
  id: string;
  version: string | number;
  timestamp?: string | number | Date;
  description?: string;
  parameters?: Record<string, unknown> | unknown[] | null;
};

// Le test peut contenir plusieurs versions
type TestWithInstances = Test & {
  instances?: TestInstance[];
  date_created?: string | Date;
  author?: { name: string }[];
  owner?: { name: string }[];
  project_id?: string;
  data_location?: { name: string }[];
  uri?: string;
};

/* ======================================================
   HELPERS
====================================================== */

// Formatage de la date
function formatDate(
  timestamp?: string | number | Date
): string {
  if (!timestamp) {
    return "Date not available";
  }

  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) {
    return String(timestamp);
  }

  return date.toLocaleString();
}

// Affichage sécurisé des paramètres
function formatParameter(value: unknown): string {
  if (value === null || value === undefined) {
    return "N/A";
  }

  if (typeof value === "object") {
    return JSON.stringify(value, null, 2);
  }

  return String(value);
}

/* ======================================================
   COMPONENT
====================================================== */

export default function TestDetail({ auth }: Props) {
  const { id } = useParams<{ id: string }>();

  /* ======================================================
     STATES
  ====================================================== */

  const [test, setTest] =
    useState<TestWithInstances | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] =
    useState<string | null>(null);

  // Version sélectionnée
  const [selectedVersionId, setSelectedVersionId] =
    useState<string | null>(null);

  /* ======================================================
     LOAD TEST
  ====================================================== */

  useEffect(() => {
    if (!id) {
      setError("Test ID is missing.");
      setLoading(false);
      return;
    }

    let active = true;

    setLoading(true);
    setError(null);

    getTest(id, auth)
      .then((data) => {
        if (!active) return;

        const loadedTest = data as TestWithInstances;

        setTest(loadedTest);

        // Sélection automatique de la première version
        const instances = loadedTest.instances || [];

        setSelectedVersionId(
          instances.length > 0
            ? instances[0].id
            : null
        );
      })
      .catch((err) => {
        if (!active) return;

        console.error("getTest error:", err);

        setError("Unable to load test metadata.");
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [id, auth]);

  /* ======================================================
     VERSIONS
  ====================================================== */

  const versions = useMemo(() => {
    if (!test?.instances) {
      return [];
    }

    // Trier les versions par ordre chronologique
    return [...test.instances].sort((a, b) => {
      const dateA = a.timestamp
        ? new Date(a.timestamp).getTime()
        : 0;

      const dateB = b.timestamp
        ? new Date(b.timestamp).getTime()
        : 0;

      return dateA - dateB;
    });
  }, [test]);

  // Version actuellement sélectionnée
  const selectedVersion = useMemo(() => {
    return (
      versions.find(
        (instance) => instance.id === selectedVersionId
      ) || null
    );
  }, [versions, selectedVersionId]);

  /* ======================================================
     SELECT VERSION
  ====================================================== */

  const handleVersionChange = (versionId: string) => {
    setSelectedVersionId(versionId);
  };

  /* ======================================================
     ERROR
  ====================================================== */

  if (error && !test && !loading) {
    return (
      <div style={{ padding: "2rem" }}>
        <p style={{ color: "#b00020" }}>
          {error}
        </p>

        <Link to="/tests">
          ← Back to Test Catalog
        </Link>
      </div>
    );
  }

  /* ======================================================
     LOADING
  ====================================================== */

  if (loading || !test) {
    return (
      <div style={{ padding: "2rem" }}>
        Loading Test metadata...
      </div>
    );
  }

  /* ======================================================
     PAGE
  ====================================================== */

  return (
    <div style={{ padding: "1rem" }}>

      {/* BACK */}

      <Link
        to="/tests"
        style={{
          color: "var(--ebrains-teal)",
          textDecoration: "none",
          marginBottom: "1rem",
          display: "inline-block",
        }}
      >
        ← Back to Test Catalog
      </Link>

      <div className="ebrains-card">

        {/* ==================================================
            HEADER
        ================================================== */}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1.5rem",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h2>{test.name}</h2>

            {test.alias && (
              <p style={{ color: "#666" }}>
                Alias: {test.alias}
              </p>
            )}
          </div>
        </div>

        {/* ==================================================
            TEST INFORMATION
        ================================================== */}

        <h3>Test Information</h3>

        <p style={{ color: "#666" }}>
          ID: {test.id}
        </p>

        <hr
          style={{
            border: 0,
            borderTop: "1px solid var(--ebrains-border)",
            margin: "1rem 0",
          }}
        />

        <p>
          {test.description ||
            "No description available."}
        </p>

        {/* ==================================================
            TEST METADATA
        ================================================== */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1rem",
            marginTop: "1.5rem",
          }}
        >
          {[
            ["Alias", test.alias],
            ["Species", test.species],
            ["Brain Region", test.brain_region],
            ["Cell Type", test.cell_type],
            ["Scope", test.model_scope],
            ["Abstraction Level", test.abstraction_level],
            ["Implementation Status", test.implementation_status],
            ["Data Type", test.data_type],
            ["Project ID", test.project_id],
          ].map(([label, value]) => (
            <div
              key={label}
              style={{
                padding: "1rem",
                background: "#f7f9fa",
                borderRadius: "6px",
              }}
            >
              <strong>{label}</strong>

              <p style={{ marginBottom: 0 }}>
                {value || "N/A"}
              </p>
            </div>
          ))}
        </div>

        {/* ==================================================
            AUTHORS AND OWNERS
        ================================================== */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1rem",
            marginTop: "1rem",
          }}
        >
          <div>
            <strong>Authors</strong>

            <p>
              {test.author?.map((item) => item.name).join(", ") ||
                "N/A"}
            </p>
          </div>

          <div>
            <strong>Owners</strong>

            <p>
              {test.owner?.map((item) => item.name).join(", ") ||
                "N/A"}
            </p>
          </div>

          <div>
            <strong>Data Location</strong>

            <p>
              {test.data_location
                ?.map((item) => item.name)
                .join(", ") || "N/A"}
            </p>
          </div>

          <div>
            <strong>URI</strong>

            <p style={{ wordBreak: "break-all" }}>
              {test.uri || "N/A"}
            </p>
          </div>
        </div>

        {/* ==================================================
            TEST VERSIONS
        ================================================== */}

        <div style={{ marginTop: "2.5rem" }}>

          {/* VERSION HEADER */}

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "1rem",
              marginBottom: "1rem",
            }}
          >
            <h3>Test Versions</h3>

            <span
              style={{
                background: "var(--ebrains-teal)",
                color: "white",
                padding: "0.4rem 0.8rem",
                borderRadius: "20px",
                fontSize: "0.85rem",
              }}
            >
              {versions.length} versions
            </span>
          </div>

          {/* NO VERSIONS */}

          {versions.length === 0 ? (
            <div
              style={{
                padding: "1.5rem",
                background: "#f7f9fa",
                borderRadius: "6px",
              }}
            >
              No versions available for this test.
            </div>
          ) : (
            <>
              {/* VERSION TABS */}

              <div
                style={{
                  display: "flex",
                  gap: "0.5rem",
                  flexWrap: "wrap",
                  borderBottom:
                    "2px solid var(--ebrains-border)",
                  paddingBottom: "0.7rem",
                }}
              >
                {versions.map((instance, index) => {
                  const active =
                    selectedVersionId === instance.id;

                  return (
                    <button
                      key={instance.id}
                      type="button"
                      onClick={() =>
                        handleVersionChange(instance.id)
                      }
                      aria-pressed={active}
                      style={{
                        padding: "0.7rem 1.2rem",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer",
                        fontWeight: active ? "bold" : "normal",
                        color: active
                          ? "#fff"
                          : "var(--ebrains-text)",
                        background: active
                          ? "var(--ebrains-teal)"
                          : "#e9eef0",
                      }}
                    >
                      Version {instance.version ?? index + 1}
                    </button>
                  );
                })}
              </div>

              {/* SELECTED VERSION CONTENT */}

              {selectedVersion && (
                <div
                  style={{
                    marginTop: "1.5rem",
                    padding: "1.5rem",
                    background: "#f7f9fa",
                    border: "1px solid var(--ebrains-border)",
                    borderRadius: "8px",
                  }}
                >

                  {/* VERSION HEADER */}

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "1rem",
                    }}
                  >
                    <h3 style={{ margin: 0 }}>
                      Version {selectedVersion.version}
                    </h3>

                    <span
                      style={{
                        fontSize: "0.85rem",
                        color: "#666",
                      }}
                    >
                      {formatDate(selectedVersion.timestamp)}
                    </span>
                  </div>

                  <hr
                    style={{
                      border: 0,
                      borderTop:
                        "1px solid var(--ebrains-border)",
                      margin: "1rem 0",
                    }}
                  />

                  {/* VERSION ID */}

                  <div style={{ marginBottom: "1.5rem" }}>
                    <strong>Version ID:</strong>

                    <p style={{ wordBreak: "break-all" }}>
                      {selectedVersion.id}
                    </p>
                  </div>

                  {/* VERSION DESCRIPTION */}

                  <div style={{ marginBottom: "1.5rem" }}>
                    <h4>Description</h4>

                    <p>
                      {selectedVersion.description ||
                        "No version description available."}
                    </p>
                  </div>

                  {/* VERSION PARAMETERS */}

                  <div>
                    <h4>Parameters</h4>

                    {!selectedVersion.parameters ||
                    (
                      Array.isArray(selectedVersion.parameters)
                        ? selectedVersion.parameters.length === 0
                        : Object.keys(
                            selectedVersion.parameters
                          ).length === 0
                    ) ? (
                      <p style={{ color: "#666" }}>
                        No parameters available for this version.
                      </p>
                    ) : (
                      <div
                        style={{
                          overflowX: "auto",
                          background: "#fff",
                          borderRadius: "6px",
                          border:
                            "1px solid var(--ebrains-border)",
                        }}
                      >
                        <table
                          style={{
                            width: "100%",
                            borderCollapse: "collapse",
                            textAlign: "left",
                          }}
                        >
                          <thead>
                            <tr
                              style={{
                                background: "var(--ebrains-teal)",
                                color: "#fff",
                              }}
                            >
                              <th style={{ padding: "0.8rem" }}>
                                Parameter
                              </th>

                              <th style={{ padding: "0.8rem" }}>
                                Value
                              </th>
                            </tr>
                          </thead>

                          <tbody>
                            {(Array.isArray(
                              selectedVersion.parameters
                            )
                              ? selectedVersion.parameters.map(
                                  (value, index) => [
                                    String(index),
                                    value,
                                  ] as [string, unknown]
                                )
                              : Object.entries(
                                  selectedVersion.parameters
                                )
                            ).map(([key, value]) => (
                              <tr key={key}>
                                <td
                                  style={{
                                    padding: "0.8rem",
                                    borderBottom: "1px solid #ddd",
                                    fontWeight: "bold",
                                  }}
                                >
                                  {key}
                                </td>

                                <td
                                  style={{
                                    padding: "0.8rem",
                                    borderBottom: "1px solid #ddd",
                                    whiteSpace: "pre-wrap",
                                    wordBreak: "break-word",
                                  }}
                                >
                                  {formatParameter(value)}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>

                  {/* VERSION ACTIONS */}

                  <div
                    style={{
                      display: "flex",
                      gap: "0.7rem",
                      flexWrap: "wrap",
                      marginTop: "1.5rem",
                    }}
                  >
                    <Link
                      to={`/tests/result?id=${encodeURIComponent(test.id)}`}
                      className="ebrains-btn-primary"
                    >
                      View Validation Results
                    </Link>

                    <Link
                      to={`/tests/compare?test1=${encodeURIComponent(test.id)}`}
                      className="ebrains-btn-primary"
                    >
                      Compare Test
                    </Link>
                  </div>

                </div>
              )}
            </>
          )}
        </div>

        {/* ==================================================
            TEST ACTIONS
        ================================================== */}

        <div
          style={{
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
            marginTop: "2rem",
          }}
        >
          <Link
            to={`/tests/result?id=${encodeURIComponent(test.id)}`}
            className="ebrains-btn-primary"
          >
            View All Validation Results
          </Link>

          <Link
            to={`/tests/compare?test1=${encodeURIComponent(test.id)}`}
            className="ebrains-btn-primary"
          >
            Compare This Test
          </Link>
        </div>

      </div>
    </div>
  );
}
