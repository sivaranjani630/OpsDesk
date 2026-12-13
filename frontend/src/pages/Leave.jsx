
import { useEffect, useState } from "react";
import { ClipboardList } from "lucide-react";
import api from "../services/api";

function Leave() {
  const [requests, setRequests] = useState([]);
  const [reason, setReason] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Get my leave requests
  const fetchRequests = async () => {
    try {
      const response = await api.get("/leave/my");
      setRequests(response.data.leaves || []);
    } catch (err) {
      setError("Unable to load leave requests");
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // Submit a leave request
  const submitLeave = async (e) => {
    e.preventDefault();
    setError("");

    if (new Date(startDate) > new Date(endDate)) {
      setError("End date must be after start date");
      return;
    }

    setLoading(true);

    try {
      await api.post("/leave", {
        reason,
        startDate,
        endDate
      });

      setReason("");
      setStartDate("");
      setEndDate("");

      fetchRequests();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to submit leave");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <p className="welcome-text">WORKFORCE MANAGEMENT</p>
          <h1>Leave Requests</h1>
          <p className="page-description">
            Submit and track your leave requests.
          </p>
        </div>
      </div>

      <div className="content-card">
        <h3><ClipboardList size={19} /> Apply for Leave</h3>

        <form onSubmit={submitLeave}>
          <input
            placeholder="Reason for leave"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
          />

          <label>Start Date</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />

          <label>End Date</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
          />

          {error && <p className="error-message">{error}</p>}

          <button className="primary-button" disabled={loading}>
            {loading ? "Submitting..." : "Submit Request"}
          </button>
        </form>
      </div>

      <div className="content-card" style={{ marginTop: 20 }}>
        <h3>My Leave Requests</h3>

        {requests.length === 0 ? (
          <p className="muted-text">No leave requests found.</p>
        ) : (
          requests.map((request) => (
            <div className="status-row" key={request._id}>
              <strong>{request.reason}</strong>
              <span>
                {new Date(request.startDate).toLocaleDateString()}
                {" - "}
                {new Date(request.endDate).toLocaleDateString()}
              </span>
              <span>{request.status}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Leave;
