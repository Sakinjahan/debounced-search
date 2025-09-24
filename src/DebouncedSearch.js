import { useState, useEffect } from "react";

function DebouncedSearch() {
  const [query, setQuery] = useState("");       // input value
  const [results, setResults] = useState([]);   // API results
  const [loading, setLoading] = useState(false);

  // Debounce logic
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const timeoutId = setTimeout(() => {
      fetchSuggestions(query);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [query]);

  // Fetch search results
  const fetchSuggestions = async (searchText) => {
    try {
      setLoading(true);
      const res = await fetch(
        `https://dummyjson.com/products/search?q=${searchText}`
      );
      const data = await res.json();
      setResults(data.products || []);
    } catch (error) {
      console.error("Error fetching:", error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Handle suggestion click
  const handleSelect = (item) => {
    setQuery(item.title);   // fill input box
    setResults([]);         // clear list after selection
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "0 auto" }}>
      <h2>🔎 Item Search</h2>

      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          marginBottom: "10px",
        }}
      />

      {loading && <p>Loading...</p>}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {results.map((item) => (
          <li
            key={item.id}
            onClick={() => handleSelect(item)} // 👈 click to select
            style={{
              padding: "8px",
              borderBottom: "1px solid #eee",
              cursor: "pointer",
              background: "#f9f9f9",
              borderRadius: "4px",
              marginBottom: "4px",
            }}
          >
            {item.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DebouncedSearch;
