import React, { useState } from "react";
import type { AddModelFormState } from "../datastore";
import type {AuthContext } from "../datastore";
interface Props {
  open: boolean;
  onClose: () => void;
  auth: AuthContext;
}

export default function AddModelModal({ open, onClose, auth }: Props) {
  const [formState, setFormState] = useState<Partial<AddModelFormState>>({
    name: "",
    alias: "",
    description: "",
    species: "",
    brain_region: "",
    cell_type: "",
    model_scope: "",
    abstraction_level: "",
    organization: "",
  });

  if (!open) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitting Model Payload:", formState);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Add New Model</h3>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "1rem" }}>
            <label>Model Name:</label>
            <input
              style={{ width: "100%", padding: "0.5rem" }}
              name="name"
              value={formState.name}
              onChange={handleChange}
              required
            />
          </div>
          <div style={{ marginBottom: "1rem" }}>
            <label>Alias:</label>
            <input
              style={{ width: "100%", padding: "0.5rem" }}
              name="alias"
              value={formState.alias}
              onChange={handleChange}
            />
          </div>
          <div style={{ marginBottom: "1rem" }}>
            <label>Description:</label>
            <textarea
              style={{ width: "100%", padding: "0.5rem" }}
              name="description"
              value={formState.description}
              onChange={handleChange}
            />
          </div>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end" }}>
            <button type="button" onClick={onClose} style={{ padding: "0.5rem 1rem" }}>
              Cancel
            </button>
            <button type="submit" className="ebrains-btn">
              Save Model
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
