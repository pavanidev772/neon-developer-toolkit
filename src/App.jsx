import NeonSetup from "./components/NeonSetup";
import Troubleshooting from "./components/Troubleshooting";
import ConnectionGuide from "./components/ConnectionGuide";
import PostgresExamples from "./components/PostgresExamples";
function App() {
  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#0b1020",
      color: "white",
      fontFamily: "Arial, sans-serif",
      padding: "40px"
    }}>
      <h1 style={{ color: "#00e5a8" }}>
        Neon Developer Toolkit
      </h1>

      <p>
        Your practical guide to building with Neon and PostgreSQL.
      </p>

      <hr />

      <h2>Welcome, Developer!</h2>

      <p>
        Learn, build, and troubleshoot your database projects.
      </p>

      <h2>Explore the Toolkit</h2>
      <ConnectionGuide />
      <PostgresExamples />
      <Troubleshooting />
      <NeonSetup />

      <ul>
        <li>Neon Getting Started Guide</li>
        <li>PostgreSQL Examples</li>
        <li>Database Troubleshooting</li>
        <li>Developer Resources</li>
      </ul>
    </div>
  );
}

export default App;
