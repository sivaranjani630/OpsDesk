
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Services from "./pages/Services";
import Shifts from "./pages/Shifts";
import Leave from "./pages/Leave";
import Incidents from "./pages/Incidents";
import Login from "./pages/Login";
import ManageLeave from "./pages/ManageLeave";

import "./App.css";

function ProtectedLayout() {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/services" element={<Services />} />
          <Route path="/shifts" element={<Shifts />} />
          <Route path="/leave" element={<Leave />} />
          <Route path="/incidents" element={<Incidents />} />
          <Route path="/manage-leave" element={<ManageLeave />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/*" element={<ProtectedLayout />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
