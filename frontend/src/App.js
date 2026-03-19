import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardPage from "./pages/DashboardPage";
import ConfigureDashboard from "./pages/ConfigureDashboard";
import TablePage from "./pages/TablePage";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <Router>
      <div style={{ display: "flex" }}>
        {/* Sidebar */}
        <Sidebar />

        {/* Content */}
        <div style={{ flex: 1, padding: "20px" }}>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/configure-dashboard" element={<ConfigureDashboard />} />
            <Route path="/table" element={<TablePage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;