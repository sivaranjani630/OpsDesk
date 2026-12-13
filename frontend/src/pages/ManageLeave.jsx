
import { useEffect, useState } from "react";
import { CheckCircle, XCircle } from "lucide-react";
import api from "../services/api";

function ManageLeave() {
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState("");

  const fetchRequests = async () => {
    try {
      const response = await api.get("/leave");
      setRequests(response.data.leaves || []);
    } catch (err) {
      setError("Unable to load leave requests");
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const updateLeave = async (id, action) => {
    try {
      await api.post(`/leave/${id}/${action}`);
      fetchRequests();
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update request");
    }
  };

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <p className="welcome-text">WORKFORCE MANAGEMENT</p>
          <h1>Manage Leave</h1>
          <p className="page-description">
            Review and approve engineer leave requests.
          </p>
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}

      <div className="content-card">
        <h3>Leave Applications</h3>

        {requests.length === 0 ? (
          <p className="muted-text">No leave requests found.</p>
        ) : (
          requests.map((request) => (
            <div className="status-row" key={request._id}>
              <div>
                <strong>
                  {request.engineer?.name || "Engineer"}
                </strong>
                <p className="muted-text">{request.reason}</p>
                <small>
                  {new Date(request.startDate).toLocaleDateString()}
                  {" - "}
                  {new Date(request.endDate).toLocaleDateString()}
                </small>
              </div>

              <span>{request.status}</span>

              {request.status === "pending" && (
                <div className="leave-actions">
                  <button
                    onClick={() => updateLeave(request._id, "approve")}
                    title="Approve"
                  >
                    <CheckCircle size={20} />
                  </button>

                  <button
                    onClick={() => updateLeave(request._id, "reject")}
                    title="Reject"
                  >
                    <XCircle size={20} />
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ManageLeave;
