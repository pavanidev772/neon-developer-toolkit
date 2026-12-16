import "./App.css";
import NeonSetup from "./components/NeonSetup";
import Troubleshooting from "./components/Troubleshooting";
import ConnectionGuide from "./components/ConnectionGuide";
import PostgresExamples from "./components/PostgresExamples";

function App() {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">N</div>
          <span>Neon Toolkit</span>
        </div>

        <p className="sidebar-label">WORKSPACE</p>

        <nav className="sidebar-nav">
          <a href="#overview" className="nav-link active">⌂ Dashboard</a>
          <a href="#connection" className="nav-link">◈ Connection Guide</a>
          <a href="#sql" className="nav-link">⌘ SQL Examples</a>
          <a href="#troubleshooting" className="nav-link">⚙ Troubleshooting</a>
          <a href="#setup" className="nav-link">▤ Setup Tutorial</a>
        </nav>

        <div className="sidebar-bottom">
          <span className="status-dot"></span>
          Built for PostgreSQL developers
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <span>Developer Workspace / Overview</span>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="github-link"
          >
            GitHub ↗
          </a>
        </header>

        <section id="overview" className="hero-section">
          <span className="eyebrow">YOUR DATABASE COMPANION</span>
          <h1>Neon Developer Toolkit</h1>
          <p>
            Everything you need to get started with Neon PostgreSQL,
            explore SQL, and solve common database problems.
          </p>
          <a href="#connection" className="primary-button">
            Explore the toolkit →
          </a>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <span>LEARNING GUIDES</span>
            <strong>02</strong>
            <small>Connection and setup</small>
          </div>

          <div className="stat-card">
            <span>SQL EXAMPLES</span>
            <strong>03</strong>
            <small>Ready-to-use queries</small>
          </div>

          <div className="stat-card">
            <span>HELP CENTER</span>
            <strong>01</strong>
            <small>Database troubleshooting</small>
          </div>
        </section>

        <section id="connection" className="tool-section">
          <div className="section-heading">
            <span className="eyebrow">01 / GET CONNECTED</span>
            <h2>Neon Connection Guide</h2>
            <p>Learn how to connect your application to Neon.</p>
          </div>
          <ConnectionGuide />
        </section>

        <section id="sql" className="tool-section">
          <div className="section-heading">
            <span className="eyebrow">02 / WRITE QUERIES</span>
            <h2>PostgreSQL Examples</h2>
            <p>Explore useful SQL commands and examples.</p>
          </div>
          <PostgresExamples />
        </section>

        <section id="troubleshooting" className="tool-section">
          <div className="section-heading">
            <span className="eyebrow">03 / SOLVE PROBLEMS</span>
            <h2>Database Troubleshooting</h2>
            <p>Find explanations and solutions to common errors.</p>
          </div>
          <Troubleshooting />
        </section>

        <section id="setup" className="tool-section">
          <div className="section-heading">
            <span className="eyebrow">04 / GET STARTED</span>
            <h2>Neon Setup Tutorial</h2>
            <p>Follow the steps to start your Neon project.</p>
          </div>
          <NeonSetup />
        </section>

        <footer className="footer">
          <p>Neon Developer Toolkit · Built for developers</p>
          <a href="https://neon.com/docs" target="_blank" rel="noreferrer">
            Official Neon Documentation ↗
          </a>
        </footer>
      </main>
    </div>
  );
}

export default App;
