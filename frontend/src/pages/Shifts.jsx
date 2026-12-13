
import { useEffect, useState } from "react";
import { CalendarDays } from "lucide-react";
import api from "../services/api";

function Shifts() {
  const [shifts, setShifts] = useState([]);
  const [engineers, setEngineers] = useState([]);
  const [services, setServices] = useState([]);
  const [engineer, setEngineer] = useState("");
  const [service, setService] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const canSchedule = ["admin", "manager"].includes(user.role);

  // Load shifts, engineers and services
  const fetchData = async () => {
    try {
      const [shiftResponse, serviceResponse] = await Promise.all([
        api.get("/shifts"),
        api.get("/services")
      ]);

      setShifts(shiftResponse.data.shifts || []);
      setServices(serviceResponse.data.services || []);

      // Load engineers only for managers and admins
      if (canSchedule) {
       const userResponse = await api.get("/users/engineers");
       setEngineers(userResponse.data.engineers || []);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load shift information"
      );
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Create a shift
  const addShift = async (e) => {
    e.preventDefault();
    setError("");

    if (new Date(startTime) >= new Date(endTime)) {
      setError("End time must be after start time");
      return;
    }

    setLoading(true);

    try {
      await api.post("/shifts", {
        engineer,
        service,
        startTime: new Date(startTime).toISOString(),
        endTime: new Date(endTime).toISOString()
      });

      setEngineer("");
      setService("");
      setStartTime("");
      setEndTime("");

      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to schedule shift"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <p className="welcome-text">WORKFORCE MANAGEMENT</p>
          <h1>Shift Scheduling</h1>
          <p className="page-description">
            Schedule engineers and manage service coverage.
          </p>
        </div>
      </div>

      {canSchedule && (
        <div className="content-card">
          <h3><CalendarDays size={19} /> Schedule a Shift</h3>

          <form onSubmit={addShift}>
            <label>Select Engineer</label>
            <select
              value={engineer}
              onChange={(e) => setEngineer(e.target.value)}
              required
            >
              <option value="">Choose engineer</option>
              {engineers.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name} ({item.email})
                </option>
              ))}
            </select>

            <label>Select Service</label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              required
            >
              <option value="">Choose service</option>
              {services.filter((item) => item.isActive).map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name}
                </option>
              ))}
            </select>

            <label>Start Time</label>
            <input
              type="datetime-local"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              required
            />

            <label>End Time</label>
            <input
              type="datetime-local"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              required
            />

            {error && <p className="error-message">{error}</p>}

            <button className="primary-button" disabled={loading}>
              {loading ? "Scheduling..." : "Schedule Shift"}
            </button>
          </form>
        </div>
      )}

      <div className="content-card" style={{ marginTop: 20 }}>
        <h3>Scheduled Shifts</h3>

        {shifts.length === 0 ? (
          <p className="muted-text">No shifts found.</p>
        ) : (
          shifts.map((shift) => (
            <div className="status-row" key={shift._id}>
              <div>
                <strong>{shift.engineer?.name || "Engineer"}</strong>
                <p className="muted-text">
                  {shift.service?.name || "Service"}
                </p>
              </div>

              <span>
                {new Date(shift.startTime).toLocaleString()}
              </span>

              <span>
                {new Date(shift.endTime).toLocaleString()}
              </span>

              <span>{shift.status}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Shifts;
