// src/pages/AddModelPage.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addTest } from "../datastore";

export default function AddTestPage({ auth }: { auth: { token: string } }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", description: "", species: "", brain_region: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const created = await addTest (formData, auth);
      navigate(`/tests/${created.id}`);
    } catch (err) {
      console.error(err);
      alert("Failed to create Test.");
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      <h2>Add New Test Model</h2>
      <form onSubmit={handleSubmit} className="ebrains-card" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div>
          <label style={{ fontWeight: "bold" }}>Test Name</label>
          <input
            className="ebrains-input"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div>
          <label style={{ fontWeight: "bold" }}>Description</label>
          <textarea
            className="ebrains-input"
            rows={4}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>
        <div>
          <label style={{ fontWeight: "bold" }}>Species</label>
          <input
            className="ebrains-input"
            value={formData.species}
            onChange={(e) => setFormData({ ...formData, species: e.target.value })}
          />
        </div>
        <button type="submit" className="ebrains-btn-primary">
          Submit Test
        </button>
      </form>
    </div>
  );
}
