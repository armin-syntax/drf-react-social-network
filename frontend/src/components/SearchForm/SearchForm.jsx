import { Search, X } from "lucide-react";
import { useState } from "react";

export default function SearchForm({ placeholder, onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    onSearch(query.trim());
  };

  const handleClear = () => {
    setQuery("");
    onSearch("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="d-flex border-bottom border-secondary"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder || "Search something..."}
        className="form-control rounded-0 border-0 shadow-none bg-transparent"
      />

      {query && (
        <button
          type="button"
          onClick={handleClear}
          className="btn btn-link text-dark rounded-0 px-2 text-decoration-none"
          aria-label="Clear search"
        >
          <X size={18} />
        </button>
      )}

      <button
        type="submit"
        className="btn btn-link text-dark rounded-0 px-2 text-decoration-none"
        aria-label="Search"
      >
        <Search size={18} />
      </button>
    </form>
  );
}
