
function NeonSetup() {
  const steps = [
    {
      title: "Create a Neon account",
      description:
        "Visit the Neon website and create an account."
    },
    {
      title: "Create a project",
      description:
        "Open the Neon dashboard and create a new PostgreSQL project."
    },
    {
      title: "Get your connection string",
      description:
        "Open your project dashboard and select Connect to find your connection details."
    },
    {
      title: "Connect your application",
      description:
        "Use the connection string with a supported PostgreSQL client in your application. Keep credentials private."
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
        Neon Database Setup Tutorial
      </h2>

      {steps.map((step, index) => (
        <div key={step.title} style={{
          backgroundColor: "#080d19",
          padding: "16px",
          borderRadius: "8px",
          marginBottom: "14px"
        }}>
          <h3>
            {index + 1}. {step.title}
          </h3>
          <p>{step.description}</p>
        </div>
      ))}

      <a
        href="https://neon.com/docs"
        target="_blank"
        rel="noreferrer"
        style={{ color: "#00e5a8" }}
      >
        Read official Neon documentation →
      </a>
    </section>
  );
}

export default NeonSetup;
