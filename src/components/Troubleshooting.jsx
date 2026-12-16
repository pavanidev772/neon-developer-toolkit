
import { useState } from "react";

function Troubleshooting() {
  const [search, setSearch] = useState("");

  const issues = [
    {
      error: "Connection refused",
      reason: "The application cannot establish a database connection.",
      solution: "Check your database connection settings and network access."
    },
    {
      error: "Authentication failed",
      reason: "The database credentials may be incorrect.",
      solution: "Verify your username and password in your Neon dashboard."
    },
    {
      error: "Table does not exist",
      reason: "The requested table may not have been created.",
      solution: "Check the table name and your database schema."
    }
  ];

  const filteredIssues = issues.filter((issue) =>
    `${issue.error} ${issue.reason} ${issue.solution}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <section style={{
      backgroundColor: "#151d32",
      padding: "24px",
      borderRadius: "12px",
      marginTop: "24px"
    }}>
      <h2 style={{ color: "#00e5a8" }}>
        Database Troubleshooting
      </h2>

      <input
        type="text"
        placeholder="Search database errors..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "6px",
          border: "1px solid #526078",
          marginBottom: "20px",
          boxSizing: "border-box"
        }}
      />

      {filteredIssues.length > 0 ? (
        filteredIssues.map((issue) => (
          <div key={issue.error} style={{
            backgroundColor: "#080d19",
            padding: "16px",
            borderRadius: "8px",
            marginBottom: "16px"
          }}>
            <h3>{issue.error}</h3>
            <p><strong>Reason:</strong> {issue.reason}</p>
            <p><strong>Solution:</strong> {issue.solution}</p>
          </div>
        ))
      ) : (
        <p>No matching errors found.</p>
      )}
    </section>
  );
}

export default Troubleshooting;
