import { useEffect, useState } from "react";

const API_URL = "http://100.58.164.160:5000/api";

function App() {
  const [apiStatus, setApiStatus] = useState("Checking...");
  const [deployments, setDeployments] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    // Check whether the backend is responding
    fetch(`${API_URL}/health`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Backend health check failed");
        }
        return response.json();
      })
      .then((data) => {
        setApiStatus(data.status === "ok" ? "Connected" : "Unavailable");
      })
      .catch(() => {
        setApiStatus("Disconnected");
      });

    // Load deployments from the backend
    fetch(`${API_URL}/deployments`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch deployments");
        }
        return response.json();
      })
      .then((data) => {
        setDeployments(data);
        setError("");
      })
      .catch((err) => {
        setError(err.message);
      });
  }, []);

  return (
    <div style={styles.app}>
      <aside style={styles.sidebar}>
        <h2 style={styles.logo}>DeployX AI</h2>

        <nav style={styles.nav}>
          <a href="#overview" style={styles.navLink}>
            Overview
          </a>
          <a href="#deployments" style={styles.navLink}>
            Deployments
          </a>
          <a href="#infrastructure" style={styles.navLink}>
            Infrastructure
          </a>
          <a href="#monitoring" style={styles.navLink}>
            Monitoring
          </a>
          <a href="#logs" style={styles.navLink}>
            Logs
          </a>
        </nav>
      </aside>

      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <h1 style={styles.heading}>Dashboard Overview</h1>
            <p style={styles.subtitle}>
              Monitor your applications and deployment activity.
            </p>
          </div>

          <div style={styles.apiBadge}>
            Backend API:{" "}
            <strong
              style={{
                color: apiStatus === "Connected" ? "#16a34a" : "#dc2626",
              }}
            >
              {apiStatus}
            </strong>
          </div>
        </header>

        <section id="overview" style={styles.metrics}>
          <div style={styles.metricCard}>
            <p style={styles.metricLabel}>Total Deployments</p>
            <h2 style={styles.metricValue}>{deployments.length}</h2>
          </div>

          <div style={styles.metricCard}>
            <p style={styles.metricLabel}>Successful</p>
            <h2 style={styles.metricValue}>
              {deployments.filter((item) => item.status === "Successful").length}
            </h2>
          </div>

          <div style={styles.metricCard}>
            <p style={styles.metricLabel}>Running</p>
            <h2 style={styles.metricValue}>
              {deployments.filter((item) => item.status === "Running").length}
            </h2>
          </div>

          <div style={styles.metricCard}>
            <p style={styles.metricLabel}>Backend Status</p>
            <h2 style={styles.metricValue}>{apiStatus}</h2>
          </div>
        </section>

        <section id="deployments" style={styles.panel}>
          <div style={styles.panelHeader}>
            <h2 style={styles.panelTitle}>Recent Deployments</h2>
            <span style={styles.smallText}>
              Data loaded from backend API
            </span>
          </div>

          {error && <p style={styles.error}>{error}</p>}

          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Application</th>
                  <th style={styles.th}>Branch</th>
                  <th style={styles.th}>Commit</th>
                  <th style={styles.th}>Status</th>
                  <th style={styles.th}>Environment</th>
                  <th style={styles.th}>Updated</th>
                </tr>
              </thead>

              <tbody>
                {deployments.map((deployment, index) => (
                  <tr key={`${deployment.app}-${index}`}>
                    <td style={styles.td}>{deployment.app}</td>
                    <td style={styles.td}>{deployment.branch}</td>
                    <td style={styles.td}>{deployment.commit}</td>
                    <td style={styles.td}>
                      <span
                        style={{
                          ...styles.status,
                          backgroundColor:
                            deployment.color === "green"
                              ? "#dcfce7"
                              : "#dbeafe",
                          color:
                            deployment.color === "green"
                              ? "#166534"
                              : "#1d4ed8",
                        }}
                      >
                        {deployment.status}
                      </span>
                    </td>
                    <td style={styles.td}>{deployment.env}</td>
                    <td style={styles.td}>{deployment.time}</td>
                  </tr>
                ))}

                {deployments.length === 0 && !error && (
                  <tr>
                    <td style={styles.td} colSpan="6">
                      Loading deployments...
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section id="infrastructure" style={styles.panel}>
          <h2 style={styles.panelTitle}>Infrastructure</h2>
          <p style={styles.bodyText}>
            Infrastructure status will be connected to AWS in a later step.
          </p>
        </section>

        <section id="monitoring" style={styles.panel}>
          <h2 style={styles.panelTitle}>Monitoring</h2>
          <p style={styles.bodyText}>
            Prometheus and Grafana metrics will be connected later.
          </p>
        </section>

        <section id="logs" style={styles.panel}>
          <h2 style={styles.panelTitle}>Logs</h2>
          <p style={styles.bodyText}>
            Application logs will be added in a later step.
          </p>
        </section>
      </main>
    </div>
  );
}

const styles = {
  app: {
    minHeight: "100vh",
    display: "flex",
    backgroundColor: "#f3f4f6",
    color: "#111827",
    fontFamily: "Arial, sans-serif",
  },
  sidebar: {
    width: "220px",
    flexShrink: 0,
    backgroundColor: "#111827",
    color: "#ffffff",
    padding: "24px 16px",
  },
  logo: {
    margin: "0 0 32px",
    fontSize: "24px",
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  navLink: {
    color: "#d1d5db",
    textDecoration: "none",
    padding: "12px",
    borderRadius: "8px",
  },
  main: {
    flex: 1,
    minWidth: 0,
    padding: "32px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "16px",
    marginBottom: "28px",
  },
  heading: {
    margin: 0,
    fontSize: "28px",
  },
  subtitle: {
    color: "#6b7280",
    marginBottom: 0,
  },
  apiBadge: {
    backgroundColor: "#ffffff",
    padding: "12px 16px",
    borderRadius: "10px",
    boxShadow: "0 1px 3px #00000010",
  },
  metrics: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "16px",
    marginBottom: "24px",
  },
  metricCard: {
    backgroundColor: "#ffffff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 1px 3px #00000010",
  },
  metricLabel: {
    color: "#6b7280",
    margin: "0 0 12px",
  },
  metricValue: {
    fontSize: "26px",
    margin: 0,
  },
  panel: {
    backgroundColor: "#ffffff",
    padding: "24px",
    borderRadius: "12px",
    marginBottom: "24px",
    boxShadow: "0 1px 3px #00000010",
  },
  panelHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "12px",
    marginBottom: "18px",
  },
  panelTitle: {
    margin: 0,
    fontSize: "20px",
  },
  smallText: {
    color: "#6b7280",
    fontSize: "13px",
  },
  tableWrapper: {
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "left",
  },
  th: {
    padding: "12px",
    borderBottom: "1px solid #e5e7eb",
    color: "#6b7280",
    fontSize: "13px",
    whiteSpace: "nowrap",
  },
  td: {
    padding: "14px 12px",
    borderBottom: "1px solid #e5e7eb",
    fontSize: "14px",
    whiteSpace: "nowrap",
  },
  status: {
    display: "inline-block",
    padding: "5px 9px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: "bold",
  },
  error: {
    color: "#b91c1c",
    backgroundColor: "#fee2e2",
    padding: "12px",
    borderRadius: "8px",
  },
  bodyText: {
    color: "#6b7280",
  },
};

export default App;