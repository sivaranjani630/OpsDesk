
import {
  LayoutDashboard,
  Server,
  CalendarDays,
  ClipboardList,
  AlertTriangle,
  LogOut,
  Activity
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const role = user.role || "engineer";

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/" },
    { name: "Services", icon: Server, path: "/services" },
    { name: "Shifts", icon: CalendarDays, path: "/shifts" },
    { name: "Leave Requests", icon: ClipboardList, path: "/leave" },
    { name: "Incidents", icon: AlertTriangle, path: "/incidents" },
    {
      name: "Manage Leave",
      icon: ClipboardList,
      path: "/manage-leave"
    }
  ];

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">O</div>
        <div>
          <h2>OpsDesk</h2>
          <span className="brand-caption">ENGINEERING OPERATIONS</span>
        </div>
      </div>

      <p className="menu-heading">WORKSPACE</p>

      <nav className="sidebar-menu">
        {menuItems
          .filter((item) => {
            if (["/services", "/shifts", "/manage-leave"].includes(item.path)) {
              return ["admin", "manager"].includes(role);
            }

            return true;
          })
          .map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                to={item.path}
                key={item.name}
                end={item.path === "/"}
                className={({ isActive }) =>
                  isActive ? "menu-item active" : "menu-item"
                }
              >
                <Icon size={19} strokeWidth={1.8} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-status">
          <span className="sidebar-status-icon">
            <Activity size={15} />
          </span>
          <div>
            <strong>Workspace active</strong>
            <span>OpsDesk operations</span>
          </div>
        </div>

        <div className="user-info">
          <strong>{user.name || "User"}</strong>
          <span>{role}</span>
        </div>

        <button className="logout-button" onClick={logout}>
          <LogOut size={17} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
