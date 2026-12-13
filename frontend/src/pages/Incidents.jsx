
import { useEffect, useState } from "react";
import { AlertTriangle } from "lucide-react";
import api from "../services/api";

function Incidents() {
  const [incidents, setIncidents] = useState([]);
  const [services, setServices] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [service, setService] = useState("");
  const [severity, setSeverity] = useState("medium");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isManager = ["admin", "manager"].includes(user.role);

  // Load incidents and services
  const fetchData = async () => {
    try {
      const [incidentResponse, serviceResponse] = await Promise.all([
        api.get("/incidents"),
        api.get("/services")
      ]);

      setIncidents(incidentResponse.data.incidents || []);
      setServices(serviceResponse.data.services || []);
    } catch (err) {
      setError("Unable to load incidents or services");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Report incident
  const reportIncident = async (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim() || !description.trim() || !service) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      await api.post("/incidents", {
        title,
        description,
        service,
        severity
      });

      setTitle("");
      setDescription("");
      setService("");
      setSeverity("medium");

      await fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to report incident");
    } finally {
      setLoading(false);
    }
  };

  // Update incident status
  const updateStatus = async (id, status) => {
    try {
      setError("");
      await api.patch(`/incidents/${id}/status`, { status });
      await fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update status");
    }
  };

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <p className="welcome-text">OPERATIONS MANAGEMENT</p>
          <h1>Incidents</h1>
          <p className="page-description">
            Report and track service incidents.
          </p>
        </div>
      </div>

      <div className="content-card">
        <h3><AlertTriangle size={19} /> Report an Incident</h3>

        <form onSubmit={reportIncident}>
          <input
            placeholder="Incident title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            minLength={3}
            maxLength={150}
          />

          <textarea
            placeholder="Describe the incident"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            minLength={5}
            maxLength={1000}
          />

          <label>Select Service</label>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            required
          >
            <option value="">Choose a service</option>
            {services.filter((item) => item.isActive).map((item) => (
              <option key={item._id} value={item._id}>
                {item.name}
              </option>
            ))}
          </select>

          <label>Severity</label>
          <select
            value={severity}
            onChange={(e) => setSeverity(e.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>

          {error && <p className="error-message">{error}</p>}

          <button className="primary-button" disabled={loading}>
            {loading ? "Reporting..." : "Report Incident"}
          </button>
        </form>
      </div>

      <div className="content-card" style={{ marginTop: 20 }}>
        <h3>Incident List</h3>

        {incidents.length === 0 ? (
          <p className="muted-text">No incidents found.</p>
        ) : (
          incidents.map((incident) => {
            const canUpdate =
              isManager ||
              incident.assignedTo?._id === user.id ||
              incident.assignedTo?._id === user._id;

            return (
              <div className="status-row" key={incident._id}>
                <div>
                  <strong>{incident.title}</strong>
                  <p className="muted-text">
                    {incident.service?.name || "Service"}
                  </p>
                  <small>
                    Assigned to: {incident.assignedTo?.name || "Not assigned"}
                  </small>
                </div>

                <span>{incident.severity.toUpperCase()}</span>

                {canUpdate ? (
                  <select
                    value={incident.status}
                    onChange={(e) =>
                      updateStatus(incident._id, e.target.value)
                    }
                  >
                    <option value="open">Open</option>
                    <option value="investigating">Investigating</option>
                    <option value="resolved">Resolved</option>
                    {isManager && (
                      <option value="closed">Closed</option>
                    )}
                  </select>
                ) : (
                  <span>{incident.status}</span>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default Incidents;
