
function PostgresExamples() {
  const examples = [
    {
      title: "Create a table",
      code: "CREATE TABLE users (\n  id SERIAL PRIMARY KEY,\n  name TEXT NOT NULL,\n  email TEXT UNIQUE\n);"
    },
    {
      title: "Insert a record",
      code: "INSERT INTO users (name, email)\nVALUES ('Alex', 'alex@example.com');"
    },
    {
      title: "Read records",
      code: "SELECT * FROM users;"
    }
  ];

  return (
    <section style={{
      backgroundColor: "#151d32",
      padding: "24px",
      borderRadius: "12px",
      marginTop: "24px"
    }}>
      <h2 style={{ color: "#00e5a8" }}>
        PostgreSQL Examples
      </h2>

      {examples.map((example) => (
        <div key={example.title} style={{ marginBottom: "24px" }}>
          <h3>{example.title}</h3>

          <button
            onClick={() => {
              navigator.clipboard.writeText(example.code);
              alert("SQL copied successfully!");
            }}
            style={{
              backgroundColor: "#00e5a8",
              color: "#080d19",
              padding: "10px 16px",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              marginBottom: "10px"
            }}
          >
            Copy SQL
          </button>

          <pre style={{
            backgroundColor: "#080d19",
            padding: "16px",
            borderRadius: "8px",
            overflowX: "auto",
            color: "#b9f6df"
          }}>
            <code>{example.code}</code>
          </pre>
        </div>
      ))}
    </section>
  );
}

export default PostgresExamples;
