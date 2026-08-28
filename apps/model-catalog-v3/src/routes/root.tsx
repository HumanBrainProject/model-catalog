// src/routes/root.tsx
import { NavLink, Outlet } from "react-router-dom";

export default function Root() {
  return (
    <div>
      <header className="ebrains-header">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h1 style={{ margin: 0, color: "var(--ebrains-teal)", fontSize: "1.5rem" }}>
            EBRAINS Model Catalog
          </h1>
          <nav style={{ display: "flex", gap: "1rem" }}>
            <NavLink to="/" className={({ isActive }) => `ebrains-nav-link ${isActive ? "active" : ""}`}>
              About
            </NavLink>
            <NavLink to="/models" className={({ isActive }) => `ebrains-nav-link ${isActive ? "active" : ""}`}>
              Models
            </NavLink>
            <NavLink to="/tests" className={({ isActive }) => `ebrains-nav-link ${isActive ? "active" : ""}`}>
              Tests
            </NavLink>
          </nav>
        </div>
      </header>
      <main style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
        <Outlet />
      </main>
    </div>
  );
}
