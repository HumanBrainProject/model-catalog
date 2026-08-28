import { useState } from "react";
import { useNavigate } from "react-router";

export default function ModelsListSearch({ auth }: { auth: { token: string } }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/models/search/result?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="page-container search-page">
      <h1>Search Model Catalog</h1>
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search by name, species, author, or keyword..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </div>
  );
}
