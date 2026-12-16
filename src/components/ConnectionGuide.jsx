
function ConnectionGuide() {
  return (
    <section style={{
      backgroundColor: "#151d32",
      padding: "24px",
      borderRadius: "12px",
      marginTop: "30px"
    }}>
      <h2 style={{ color: "#00e5a8" }}>
        Neon Connection Guide
      </h2>

      <p>
        Learn how to connect your application to a Neon PostgreSQL database.
      </p>

      <h3>Getting Started</h3>

      <ol>
        <li>Create a Neon project.</li>
        <li>Open your Neon dashboard.</li>
        <li>Find your database connection details.</li>
        <li>Store your connection string securely.</li>
      </ol>

      <p style={{ color: "#aab5ca" }}>
        Never share your database password or connection string publicly.
      </p>
    </section>
  );
}

export default ConnectionGuide;
