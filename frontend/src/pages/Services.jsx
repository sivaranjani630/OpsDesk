
import { useEffect, useState } from "react";
import { Plus, Server } from "lucide-react";
import api from "../services/api";

function Services() {
  const [services, setServices] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const canManage = ["admin", "manager"].includes(user.role);
  const isAdmin = user.role === "admin";

  // Load services
  const fetchServices = async () => {
    try {
      const response = await api.get("/services");
      setServices(response.data.services || []);
    } catch (err) {
      setError("Unable to load services");
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // Add a service
  const addService = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !description.trim()) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      await api.post("/services", {
        name: name.trim(),
        description: description.trim()
      });

      setName("");
      setDescription("");
      await fetchServices();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to add service");
    } finally {
      setLoading(false);
    }
  };

  // Delete a service
  const deleteService = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this service?");
    if (!confirmed) return;

    try {
      setError("");
      await api.delete(`/services/${id}`);
      await fetchServices();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete service");
    }
  };

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <p className="welcome-text">WORKSPACE MANAGEMENT</p>
          <h1>Services</h1>
          <p className="page-description">
            Manage engineering services and systems.
          </p>
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}

      {canManage && (
        <div className="content-card">
          <h3><Server size={19} /> Add New Service</h3>

          <form onSubmit={addService}>
            <input
              placeholder="Service name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              maxLength={100}
            />

            <input
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              maxLength={500}
            />

            <button type="submit" className="primary-button" disabled={loading}>
              <Plus size={17} />
              {loading ? "Adding..." : "Add Service"}
            </button>
          </form>
        </div>
      )}

      <div className="content-card" style={{ marginTop: 20 }}>
        <h3>Service List</h3>

        {services.length === 0 ? (
          <p className="muted-text">No services found.</p>
        ) : (
          services.map((service) => (
            <div className="status-row" key={service._id}>
              <div>
                <strong>{service.name}</strong>
                <p className="muted-text">{service.description}</p>
                <small>{service.isActive ? "Active" : "Inactive"}</small>
              </div>

              {isAdmin && (
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => deleteService(service._id)}
                >
                  Delete
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Services;
