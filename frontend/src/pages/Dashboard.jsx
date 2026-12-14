
import { useEffect, useState } from "react";
import {
  Server,
  CalendarCheck,
  AlertTriangle,
  ClipboardList,
  Activity
} from "lucide-react";
import api from "../services/api";

const incidentStatuses = [
  { label: "Open", color: "#E58F83" },
  { label: "Investigating", color: "#E9AD65" },
  { label: "Resolved", color: "#83BBA5" },
  { label: "Closed", color: "#92968B" }
];

const shiftStatuses = [
  { label: "Scheduled", color: "#B0B88A" },
  { label: "Completed", color: "#83BBA5" },
  { label: "Cancelled", color: "#E58F83" }
];

function Dashboard() {
  const [stats, setStats] = useState({
    services: 0,
    shifts: 0,
    incidents: 0,
    openIncidents: 0
  });

  const [incidentCounts, setIncidentCounts] = useState({});
  const [shiftCounts, setShiftCounts] = useState({});
  const [serviceCounts, setServiceCounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [serviceRes, shiftRes, incidentRes] =
          await Promise.all([
            api.get("/services"),
            api.get("/shifts"),
            api.get("/incidents")
          ]);

        const services = serviceRes.data.services || [];
        const shifts = shiftRes.data.shifts || [];
        const incidents = incidentRes.data.incidents || [];

        const activeServices = services.filter(
          (item) => item.isActive
        );

        const scheduledShifts = shifts.filter(
          (item) => item.status === "scheduled"
        );

        setStats({
          services: activeServices.length,
          shifts: scheduledShifts.length,
          incidents: incidents.length,
          openIncidents: incidents.filter(
            (item) => item.status === "open"
          ).length
        });

        const newIncidentCounts = {
          open: 0,
          investigating: 0,
          resolved: 0,
          closed: 0
        };

        incidents.forEach((incident) => {
          if (newIncidentCounts[incident.status] !== undefined) {
            newIncidentCounts[incident.status]++;
          }
        });

        setIncidentCounts(newIncidentCounts);

        const newShiftCounts = {
          scheduled: 0,
          completed: 0,
          cancelled: 0
        };

        shifts.forEach((shift) => {
          if (newShiftCounts[shift.status] !== undefined) {
            newShiftCounts[shift.status]++;
          }
        });

        setShiftCounts(newShiftCounts);

        const serviceMap = {};

        incidents.forEach((incident) => {
          const serviceName =
            incident.service?.name || "Unknown Service";

          serviceMap[serviceName] =
            (serviceMap[serviceName] || 0) + 1;
        });

        const serviceData = Object.entries(serviceMap)
          .map(([name, count]) => ({ name, count }))
          .sort((a, b) => b.count - a.count);

        setServiceCounts(serviceData);
      } catch (err) {
        setError("Unable to load dashboard data. Please refresh.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const cards = [
    {
      title: "Active Services",
      value: stats.services,
      icon: Server,
      color: "blue",
      accent: "#B0B88A",
      note: "Services currently active"
    },
    {
      title: "Scheduled Shifts",
      value: stats.shifts,
      icon: CalendarCheck,
      color: "green",
      accent: "#83BBA5",
      note: "Upcoming scheduled coverage"
    },
    {
      title: "Total Incidents",
      value: stats.incidents,
      icon: ClipboardList,
      color: "purple",
      accent: "#B9A5D5",
      note: "All reported incidents"
    },
    {
      title: "Open Incidents",
      value: stats.openIncidents,
      icon: AlertTriangle,
      color: "red",
      accent: "#E58F83",
      note: "Require attention"
    }
  ];

  const totalIncidentCount = Object.values(incidentCounts)
    .reduce((sum, count) => sum + count, 0);

  const totalShiftCount = Object.values(shiftCounts)
    .reduce((sum, count) => sum + count, 0);

  let currentAngle = 0;

  const donutSegments = incidentStatuses.map((status) => {
    const count = incidentCounts[status.label.toLowerCase()] || 0;
    const percentage = totalIncidentCount
      ? (count / totalIncidentCount) * 100
      : 0;

    const segment = {
      ...status,
      count,
      percentage,
      start: currentAngle,
      end: currentAngle + percentage * 3.6
    };

    currentAngle = segment.end;
    return segment;
  });

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <p className="welcome-text">YOUR WORKSPACE / OVERVIEW</p>
          <h1>Operations dashboard</h1>
          <p className="page-description">
            A clear view of your engineering operations and team activity.
          </p>
        </div>

        <div className="live-status">
          <span className="status-dot"></span>
          Operations overview
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}

      <div className="stats-grid">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              className="stat-card"
              key={card.title}
              style={{ "--card-accent": card.accent }}
            >
              <div className={`stat-icon ${card.color}`}>
                <Icon size={20} />
              </div>

              <h3>{card.title}</h3>
              <h2>{loading ? "—" : card.value}</h2>
              <p className="stat-note">{card.note}</p>
            </div>
          );
        })}
      </div>

      <div className="charts-grid">
        <div className="content-card chart-card">
          <div className="chart-heading">
            <div>
              <h3>Incident overview</h3>
              <p>Distribution by incident status</p>
            </div>
            <Activity size={21} color="#E9AD65" />
          </div>

          {totalIncidentCount === 0 ? (
            <div className="chart-empty">
              <ClipboardList size={32} />
              <p>No incident data available yet.</p>
            </div>
          ) : (
            <div className="donut-layout">
              <div
                className="donut-chart"
                style={{
                  background: `conic-gradient(${donutSegments
                    .map(
                      (item) =>
                        `${item.color} ${item.start}deg ${item.end}deg`
                    )
                    .join(", ")})`
                }}
              >
                <div className="donut-center">
                  <strong>{totalIncidentCount}</strong>
                  <span>Total incidents</span>
                </div>
              </div>

              <div className="chart-legend">
                {donutSegments.map((item) => (
                  <div className="legend-item" key={item.label}>
                    <span
                      className="legend-dot"
                      style={{ background: item.color }}
                    />
                    <span>{item.label}</span>
                    <strong>{item.count}</strong>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="content-card chart-card">
          <div className="chart-heading">
            <div>
              <h3>Shift distribution</h3>
              <p>Current shift status breakdown</p>
            </div>
            <CalendarCheck size={21} color="#B0B88A" />
          </div>

          {totalShiftCount === 0 ? (
            <div className="chart-empty">
              <CalendarCheck size={32} />
              <p>No shift data available yet.</p>
            </div>
          ) : (
            <div className="bar-chart">
              {shiftStatuses.map((item) => {
                const count =
                  shiftCounts[item.label.toLowerCase()] || 0;

                const percentage = totalShiftCount
                  ? (count / totalShiftCount) * 100
                  : 0;

                return (
                  <div className="bar-item" key={item.label}>
                    <div className="bar-label">
                      <span>{item.label}</span>
                      <strong>{count}</strong>
                    </div>

                    <div className="bar-track">
                      <div
                        className="bar-fill"
                        style={{
                          width: `${percentage}%`,
                          background: item.color
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="content-card chart-card service-chart-card">
          <div className="chart-heading">
            <div>
              <h3>Incidents by service</h3>
              <p>Services with reported incidents</p>
            </div>
            <Server size={21} color="#B9A5D5" />
          </div>

          {serviceCounts.length === 0 ? (
            <div className="chart-empty">
              <Server size={32} />
              <p>No service incidents recorded yet.</p>
            </div>
          ) : (
            <div className="bar-chart">
              {serviceCounts.map((service) => {
                const maxCount = Math.max(
                  ...serviceCounts.map((item) => item.count)
                );

                const percentage =
                  (service.count / maxCount) * 100;

                return (
                  <div className="bar-item" key={service.name}>
                    <div className="bar-label">
                      <span>{service.name}</span>
                      <strong>{service.count}</strong>
                    </div>

                    <div className="bar-track">
                      <div
                        className="bar-fill service-bar-fill"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="content-card summary-card">
        <h3>Operations summary</h3>
        <p>
          {loading
            ? "Loading your workspace statistics..."
            : `You currently have ${stats.services} active services, ${stats.shifts} scheduled shifts and ${stats.openIncidents} open incidents.`}
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
