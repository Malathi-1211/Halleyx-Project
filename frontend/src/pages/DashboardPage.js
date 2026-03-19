import { useState } from "react";
import { useNavigate } from "react-router-dom";

function DashboardPage() {
  const [tab, setTab] = useState("dashboard");
  const navigate = useNavigate();

  return (
    <div>
      <h2>Customer Orders</h2>
      <p style={{ color: "#666" }}>
        View and manage customer orders and details
      </p>

      {/* Tabs */}
      <div style={{ marginBottom: "20px" }}>
        <span
          onClick={() => setTab("dashboard")}
          style={{
            marginRight: "20px",
            cursor: "pointer",
            borderBottom: tab === "dashboard" ? "2px solid green" : "none",
          }}
        >
          Dashboard
        </span>

        <span
          onClick={() => setTab("table")}
          style={{
            cursor: "pointer",
            borderBottom: tab === "table" ? "2px solid green" : "none",
          }}
        >
          Table
        </span>
      </div>

      {/* Dashboard View */}
      {tab === "dashboard" ? (
        <div
          style={{
            height: "60vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            border: "1px solid #eee",
          }}
        >
          <h3>Dashboard Not Configured</h3>
          <p>Configure your dashboard to start viewing analytics</p>

          <button
            onClick={() => navigate("/configure-dashboard")}
            style={{
              border: "1px solid green",
              color: "green",
              padding: "8px 16px",
              background: "white",
              cursor: "pointer",
            }}
          >
            Configure Dashboard
          </button>
        </div>
      ) : (
        <div>
          <table border="1" cellPadding="10" style={{ width: "100%" }}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>John</td>
                <td>Done</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default DashboardPage;