import { useState } from "react";
import "./App.css";

function App() {
  const [domainName, setDomainName] = useState("");
  const [results, setResults] = useState([]);

  const extensions = [
    ".com",
    ".net",
    ".org",
    ".io",
    ".ai",
    ".co",
    ".in",
    ".app",
    ".dev",
    ".xyz",
  ];

  function checkDomains(e) {
    e.preventDefault();

    if (domainName.trim() === "") {
      alert("Please enter a domain name");
      return;
    }

    const cleanName = domainName
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "")
      .replace(/\./g, "");

    const checkedResults = extensions.map((extension, index) => {
      return {
        id: index,
        name: cleanName + extension,
        status: index % 3 === 0 ? "Maybe Taken" : "Demo Available",
      };
    });

    setResults(checkedResults);
  }

  function clearResults() {
    setDomainName("");
    setResults([]);
  }

  return (
    <div className="app">
      <div className="card">
        <h1>Domain Extension Checker</h1>

        <p className="subtitle">
          Check your domain idea across popular extensions
        </p>

        <form onSubmit={checkDomains} className="search-form">
          <input
            type="text"
            placeholder="Example: royaltech"
            value={domainName}
            onChange={(e) => setDomainName(e.target.value)}
          />

          <button type="submit">Check</button>
        </form>

        {results.length > 0 && (
          <button className="clear-btn" onClick={clearResults}>
            Clear Results
          </button>
        )}

        <div className="results">
          {results.map((domain) => (
            <div className="domain-card" key={domain.id}>
              <h3>{domain.name}</h3>

              <span
                className={
                  domain.status === "Demo Available"
                    ? "status available"
                    : "status taken"
                }
              >
                {domain.status}
              </span>
            </div>
          ))}
        </div>

        {results.length === 0 && (
          <p className="empty-text">Enter a name to check extensions.</p>
        )}
      </div>
    </div>
  );
}

export default App;