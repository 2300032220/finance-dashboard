import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import RoleSwitcher from "./components/RoleSwitcher";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [role, setRole] = useState("viewer");
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div
      style={{
        background: darkMode ? "#121212" : "#ffffff",
        color: darkMode ? "#ffffff" : "#000000",
        minHeight: "100vh",
        padding: "20px",
        transition: "0.3s",
      }}
    >
      <h1 style={{ color: darkMode ? "#ffffff" : "#000000" }}>
  Finance Dashboard
</h1>

      {/*  Top Controls */}
      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
        <RoleSwitcher role={role} setRole={setRole} />

        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            padding: "5px 10px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
          }}
        >
          {darkMode ? "🌙 Dark" : "☀️ Light"}
        </button>
      </div>

      {/*  Navigation */}
      <div style={{ marginTop: "20px" }}>
        <button onClick={() => setPage("dashboard")}>Dashboard</button>

        <button
          onClick={() => setPage("transactions")}
          style={{ marginLeft: "10px" }}
        >
          Transactions
        </button>
      </div>

      {/*  Page Content */}
      <div style={{ marginTop: "20px" }}>
        {page === "dashboard" ? (
          <Dashboard />
        ) : (
          <Transactions role={role} />
        )}
      </div>
    </div>
  );
}