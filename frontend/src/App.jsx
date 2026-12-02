import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./App.css";

function App() {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchHealth = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/health");

      if (!response.ok) {
        throw new Error("Backend returned an error");
      }

      const data = await response.json();
      setHealth(data);
    } catch (err) {
      setError("Backend is currently unavailable");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHealth();
  }, []);

  return (
    <div className="dashboard">
      <header>
        <h1>DevOps Pulse</h1>
        <p>Application Health Monitoring Dashboard</p>
      </header>

      <div className="status-card">
        <h2>Backend Service Status</h2>

        {loading && <p>Checking service health...</p>}

        {health && (
          <>
            <h1 className="up">● {health.status}</h1>

            <div className="details">
              <p>Application: {health.application}</p>
              <p>Version: {health.version}</p>
              <p>Uptime: {health.uptime} seconds</p>
            </div>
          </>
        )}

        {error && <h3 className="down">{error}</h3>}

        <button onClick={fetchHealth} disabled={loading}>
          Refresh Status
        </button>
      </div>

      <footer>
        Deployed using Docker, Amazon ECR and Amazon ECS Fargate
      </footer>
    </div>
  );
}

// Mount React application into the HTML root element
const rootElement = document.getElementById("root");

if (rootElement) {
  createRoot(rootElement).render(<App />);
}

export default App;