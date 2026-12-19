# Neon Developer Toolkit

A beginner-friendly developer workspace for exploring Neon PostgreSQL, learning SQL, and understanding database development.

![Neon Developer Toolkit Dashboard](./dashboard%20(2).png)

## About

Neon Developer Toolkit is an open-source project built to make PostgreSQL learning and database setup easier through practical guides, SQL examples, and troubleshooting resources.

The project combines a developer dashboard with an interactive SQL learning playground.

## Features

- **Neon Connection Guide** – Step-by-step database connection guidance.
- **PostgreSQL Examples** – Ready-to-use SQL examples for common operations.
- **SQL Playground** – Practice SQL using an interactive simulated environment.
- **Copy SQL** – Copy example queries with one click.
- **Saved Queries** – Save frequently used SQL examples.
- **Query History** – Review previously entered queries.
- **Database Troubleshooting** – Understand common database errors and solutions.
- **Setup Tutorial** – Beginner-friendly Neon database setup instructions.

## Technology Stack

- React
- JavaScript
- Vite
- PostgreSQL
- Neon

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/pavanidev772/neon-developer-toolkit.git
```

### 2. Navigate to the project

```bash
cd neon-developer-toolkit
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Project Structure

```text
neon-developer-toolkit/
├── public/
├── src/
│   ├── components/
│   │   ├── ConnectionGuide.jsx
│   │   ├── NeonSetup.jsx
│   │   ├── PostgresExamples.jsx
│   │   └── Troubleshooting.jsx
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── README.md
```

## SQL Playground Information

The SQL Playground currently operates in simulation mode.

It recognizes common SQL statement patterns and displays illustrative sample results. Queries are not currently validated or executed against a live PostgreSQL database.

Saved queries and query history are stored locally in the browser.

## Security

- Never expose database passwords or private connection strings.
- Never commit API keys or sensitive credentials to GitHub.
- Use environment variables for private configuration.

## Project Status

The toolkit is under active development. Future improvements will focus on practical database exercises, enhanced SQL learning, and improved usability.

## Roadmap

- [x] Neon connection guide
- [x] PostgreSQL SQL examples
- [x] Copy SQL queries
- [x] Database troubleshooting guide
- [x] Neon setup tutorial
- [x] Troubleshooting search
- [x] SQL Playground simulation
- [x] Saved queries and query history
- [ ] Add more PostgreSQL examples
- [ ] Add interactive database learning exercises
- [ ] Integrate a live PostgreSQL database
- [ ] Improve mobile responsiveness

## License

This project is licensed under the [MIT License](./LICENSE).

## Acknowledgements

- [Neon Documentation](https://neon.com/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [React Documentation](https://react.dev/)

---

**Built with React and PostgreSQL learning resources.**

