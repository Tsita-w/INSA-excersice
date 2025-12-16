import { useState, useEffect } from "react";

export default function Search() {
  const [query, setQuery] = useState("");      // User input
  const [results, setResults] = useState([]);  // API results
  const [loading, setLoading] = useState(false); // Loading state

  // Debounce logic
  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    const timeoutId = setTimeout(() => {
      fetchData(query);
    }, 500); // 500ms debounce

    return () => clearTimeout(timeoutId); // cleanup old timeout
  }, [query]);

  // Fetch GitHub repos
  async function fetchData(searchText) {
    try {
      setLoading(true);
      const res = await fetch(
        `https://api.github.com/search/repositories?q=${searchText}`
      );
      const data = await res.json();
      setResults(data.items || []);
    } catch (err) {
      console.error("API error:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6 max-w-xl mx-auto">
      <input
        type="text"
        placeholder="Search GitHub repos..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {loading && <p className="mt-3 text-gray-500">Loading...</p>}

      <ul className="mt-4 space-y-2">
        {results.map((repo) => (
          <li
            key={repo.id}
            className="p-3 bg-gray-100 rounded-lg shadow-sm hover:bg-gray-200"
          >
            <a href={repo.html_url} target="_blank" rel="noreferrer">
              <p className="font-semibold">{repo.name}</p>
              <p className="text-sm text-gray-600">{repo.owner.login}</p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
