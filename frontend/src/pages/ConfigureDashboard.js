import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  ZAxis,
  ResponsiveContainer
} from "recharts";
import GridLayout from "react-grid-layout";
import "/node_modules/react-grid-layout/css/styles.css";
import "/node_modules/react-resizable/css/styles.css";

const API_WIDGETS = "http://localhost:5000/api/widgets";

// 🔹 DATA
const barData = [
  { name: "Jan", value: 30 },
  { name: "Feb", value: 45 },
  { name: "Mar", value: 28 },
  { name: "Apr", value: 50 },
  { name: "May", value: 40 },
];

const lineData = [
  { name: "Week 1", value: 10 },
  { name: "Week 2", value: 25 },
  { name: "Week 3", value: 15 },
  { name: "Week 4", value: 30 },
];

const areaData = [
  { name: "2020", value: 100 },
  { name: "2021", value: 300 },
  { name: "2022", value: 200 },
  { name: "2023", value: 450 },
];

const pieData = [
  { name: "Product A", value: 400 },
  { name: "Product B", value: 300 },
  { name: "Product C", value: 300 },
  { name: "Product D", value: 200 },
];

const scatterData = [
  { x: 10, y: 30 },
  { x: 20, y: 50 },
  { x: 30, y: 40 },
  { x: 40, y: 80 },
  { x: 50, y: 60 },
];

const COLORS = ["#4caf50", "#2196f3", "#ff9800", "#9c27b0", "#f44336"];

function ConfigureDashboard() {
  const navigate = useNavigate();

  const [widgets, setWidgets] = useState([]);
  const [selectedWidget, setSelectedWidget] = useState(null);
  const [widgetTitle, setWidgetTitle] = useState("");
  const [widgetWidth, setWidgetWidth] = useState(4);
  const [widgetHeight, setWidgetHeight] = useState(6);
  const [open, setOpen] = useState({ charts: true, tables: true, kpis: true });

  // 🔹 FETCH WIDGETS FROM BACKEND
  useEffect(() => {
    const fetchWidgets = async () => {
      try {
        const res = await axios.get(API_WIDGETS);
        if (res.data.length > 0) {
          setWidgets(res.data);
        } else {
          // Default widgets if none in DB
          const defaultWidgets = [
            { id: "bar", type: "Bar Chart", x: 0, y: 0, w: 4, h: 6, title: "Consolidate chart" },
            { id: "line", type: "Line Chart", x: 4, y: 0, w: 4, h: 6, title: "Monthly Financial Overview" },
            { id: "pie", type: "Pie Chart", x: 8, y: 0, w: 4, h: 6, title: "Sales Share" },
            { id: "area", type: "Area Chart", x: 0, y: 6, w: 6, h: 7, title: "Growth Analytics" },
            { id: "scatter", type: "Scatter Plot", x: 6, y: 6, w: 6, h: 7, title: "Performance Correlation" },
          ];
          setWidgets(defaultWidgets);
        }
      } catch (err) {
        console.error("Error fetching widgets:", err);
      }
    };
    fetchWidgets();
  }, []);

  // 🔹 AUTO-SYNC WIDGETS ON CHANGE
  const syncWidgets = async (newWidgets) => {
    try {
      await axios.post(`${API_WIDGETS}/sync`, newWidgets);
    } catch (err) {
      console.error("Error syncing widgets:", err);
    }
  };

  const handleAddWidget = async () => {
    const newId = `widget-${Date.now()}`;
    const newWidget = {
      id: newId,
      type: selectedWidget,
      title: widgetTitle,
      x: (widgets.length * 4) % 12,
      y: Infinity,
      w: widgetWidth,
      h: widgetHeight,
    };
    const updated = [...widgets, newWidget];
    setWidgets(updated);
    syncWidgets(updated);
    setSelectedWidget(null);
  };

  const toggle = (key) => {
    setOpen({ ...open, [key]: !open[key] });
  };

  const renderChart = (type) => {
    switch (type) {
      case "Bar Chart":
        return (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <XAxis dataKey="name" fontSize={10} />
              <YAxis fontSize={10} />
              <Tooltip />
              <Bar dataKey="value" fill="#2196f3" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );
      case "Line Chart":
        return (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineData}>
              <XAxis dataKey="name" fontSize={10} />
              <YAxis fontSize={10} />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#4caf50" strokeWidth={3} dot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        );
      case "Pie Chart":
        return (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={pieData} dataKey="value" cx="50%" cy="50%" outerRadius="70%">
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: "10px" }} />
            </PieChart>
          </ResponsiveContainer>
        );
      case "Area Chart":
        return (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={areaData}>
              <XAxis dataKey="name" fontSize={10} />
              <YAxis fontSize={10} />
              <Tooltip />
              <Area type="monotone" dataKey="value" stroke="#9c27b0" fill="#f3e5f5" />
            </AreaChart>
          </ResponsiveContainer>
        );
      case "Scatter Plot":
        return (
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart>
              <XAxis type="number" dataKey="x" name="stature" fontSize={10} />
              <YAxis type="number" dataKey="y" name="weight" fontSize={10} />
              <Tooltip cursor={{ strokeDasharray: "3 3" }} />
              <Scatter name="A school" data={scatterData} fill="#ff9800" />
            </ScatterChart>
          </ResponsiveContainer>
        );
      default:
        return <div style={{ textAlign: "center", color: "#888" }}>Chart Preview</div>;
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", background: "#f7f7f7" }}>      {/* 🔹 LEFT PANEL */}
      <div style={leftPanel}>
        <div style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}>
          <button onClick={() => navigate(-1)} style={backBtn}>←</button>
          <div style={{ marginLeft: "10px" }}>
            <h3 style={{ margin: 0, fontSize: "16px" }}>Configure dashboard</h3>
            <p style={{ margin: 0, fontSize: "11px", color: "#666" }}>Configure your dashboard to start viewing analytics</p>
          </div>
        </div>

        <label style={labelStyle}>Show data for</label>
        <select style={input}>
          <option>All time</option>
          <option>Last 30 Days</option>
        </select>

        <h4 style={{ marginTop: "20px", fontSize: "14px", fontWeight: "600" }}>Widget library</h4>
        <p style={{ fontSize: "11px", color: "#888", marginBottom: "10px" }}>Drag and drop your canvas</p>

        {/* Charts */}
        <div style={box}>
          <div style={header} onClick={() => toggle("charts")}>
            Charts {open.charts ? "▲" : "▼"}
          </div>
          {open.charts && (
            <div style={{ padding: "5px" }}>
              {[
                { name: "Bar Chart", icon: "📊" },
                { name: "Line Chart", icon: "📈" },
                { name: "Pie Chart", icon: "🥧" },
                { name: "Area Chart", icon: "📉" },
                { name: "Scatter Plot", icon: "⁝" }
              ].map(chart => (
                <div 
                  key={chart.name}
                  onClick={() => {
                    setSelectedWidget(chart.name);
                    setWidgetTitle(`Consolidate ${chart.name}`);
                    setWidgetWidth(4);
                    setWidgetHeight(6);
                  }} 
                  style={widgetItem}
                >
                  <span style={{ marginRight: "10px" }}>{chart.icon}</span> {chart.name}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Tables */}
        <div style={box}>
          <div style={header} onClick={() => toggle("tables")}>
            Tables {open.tables ? "▲" : "▼"}
          </div>
          {open.tables && (
            <div style={{ padding: "5px" }}>
              <div onClick={() => setSelectedWidget("Table")} style={widgetItem}>
                <span style={{ marginRight: "10px" }}>📋</span> Table
              </div>
            </div>
          )}
        </div>

        {/* KPIs */}
        <div style={box}>
          <div style={header} onClick={() => toggle("kpis")}>
            KPIs {open.kpis ? "▲" : "▼"}
          </div>
          {open.kpis && (
            <div style={{ padding: "5px" }}>
              <div onClick={() => setSelectedWidget("KPI")} style={widgetItem}>
                <span style={{ marginRight: "10px" }}>📌</span> KPI Value
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 🔹 MAIN CANVAS (DASHBOARD) */}
      <div style={canvasArea}>
        <div style={gridBackground}></div>
        
        <div style={{ position: "relative", zIndex: 1, height: "100%", overflowY: "auto" }}>
           <GridLayout
              className="layout"
              layout={widgets.map(w => ({ i: w.id, x: w.x, y: w.y, w: w.w, h: w.h }))}
              cols={12}
              rowHeight={30}
              width={1000}
              isDraggable={true}
              isResizable={true}
           >
              {widgets.map(widget => (
                <div key={widget.id} style={card}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                    <h4 style={{ margin: 0, fontSize: "12px", fontWeight: "600" }}>{widget.title}</h4>
                    <span style={{ fontSize: "10px", color: "#999" }}>⚙️</span>
                  </div>
                  <div style={{ height: "calc(100% - 30px)" }}>
                    {renderChart(widget.type)}
                  </div>
                </div>
              ))}
           </GridLayout>
        </div>

        {/* Footer Actions */}
        <div style={footerStyle}>
           <button style={cancelActionBtn} onClick={() => navigate("/")}>Cancel</button>
           <button style={saveActionBtn} onClick={() => navigate("/")}>Save</button>
        </div>
      </div>

      {/* 🔥 CONFIG PANEL */}
      {selectedWidget && (
        <div style={panel}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <h3 style={{ margin: 0, fontSize: "18px" }}>Widget configuration</h3>
            <button onClick={() => setSelectedWidget(null)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "18px", color: "#999" }}>✕</button>
          </div>

          <div style={previewBox}>
            <div style={previewHeader}>Live Preview</div>
            <div style={previewContent}>
              {renderChart(selectedWidget)}
            </div>
          </div>

          <label style={labelStyle}>Widget title *</label>
          <input value={widgetTitle} onChange={(e) => setWidgetTitle(e.target.value)} style={input} />

          <label>Widget type *</label>
          <input value={selectedWidget} readOnly style={input} />

          <label>Description</label>
          <textarea style={{ ...input, height: "80px" }} placeholder="Optional description..."></textarea>

          <h4 style={{ fontSize: "14px", marginTop: "20px" }}>Widget size</h4>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
               <label style={{ fontSize: "11px", color: "#666" }}>Width (Columns)</label>
               <input type="number" value={widgetWidth} onChange={(e) => setWidgetWidth(Number(e.target.value))} style={input} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
               <label style={{ fontSize: "11px", color: "#666" }}>Height (Rows)</label>
               <input type="number" value={widgetHeight} onChange={(e) => setWidgetHeight(Number(e.target.value))} style={input} />
            </div>
          </div>

          <h4>Data setting</h4>

          {selectedWidget === "Pie Chart" ? (
            <>
              <label>Choose chart data</label>
              <select style={input}>
                <option>Product</option>
                <option>Quantity</option>
                <option>Unit price</option>
                <option>Total amount</option>
                <option>Status</option>
                <option>Created by</option>
              </select>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                <input type="checkbox" defaultChecked id="showLegend" />
                <label htmlFor="showLegend">Show legend</label>
              </div>
            </>
          ) : (
            <>
              <label>Select metric</label>
              <select style={input}>
                <option>Customer ID</option>
                <option>Customer name</option>
                <option>Email id</option>
                <option>Order date</option>
                <option>Product</option>
                <option>Total amount</option>
              </select>

              <label>Aggregation</label>
              <select style={input}>
                <option>Sum</option>
                <option>Average</option>
                <option>Count</option>
              </select>
            </>
          )}

          <div style={modalFooterConfig}>
            <button style={cancelBtnConfig} onClick={() => setSelectedWidget(null)}>Cancel</button>
            <button style={addBtn} onClick={handleAddWidget}>Add</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ConfigureDashboard;

// 🔹 STYLES
const leftPanel = {
  width: "280px",
  background: "#fff",
  borderRight: "1px solid #ddd",
  padding: "20px",
  overflowY: "auto",
};

const backBtn = {
  background: "#f0f0f0",
  border: "none",
  borderRadius: "4px",
  padding: "5px 10px",
  cursor: "pointer",
};

const labelStyle = {
  fontSize: "12px",
  fontWeight: "500",
  marginTop: "15px",
  display: "block",
};

const widgetItem = {
  padding: "8px 12px",
  margin: "4px 0",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "13px",
  display: "flex",
  alignItems: "center",
  border: "1px solid transparent",
  transition: "all 0.2s",
  background: "#fdfdfd",
  "&:hover": {
    background: "#f0fcf0",
    borderColor: "#4caf50",
  }
};

const box = {
  marginTop: "10px",
  border: "1px solid #eee",
  borderRadius: "8px",
  overflow: "hidden",
};

const header = {
  padding: "10px 15px",
  background: "#f9f9f9",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: "13px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const canvasArea = {
  flex: 1,
  position: "relative",
  background: "#f4f5f7",
  padding: "20px",
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
};

const gridBackground = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundImage: "linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)",
  backgroundSize: "20px 20px",
  opacity: 0.5,
};

const footerStyle = {
  position: "absolute",
  bottom: "20px",
  right: "20px",
  display: "flex",
  gap: "10px",
  zIndex: 10,
};

const cancelActionBtn = {
  padding: "8px 20px",
  background: "#fff",
  border: "1px solid #4caf50",
  color: "#4caf50",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "600",
};

const saveActionBtn = {
  padding: "8px 24px",
  background: "#4caf50",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "600",
};

const panel = {
  position: "fixed",
  right: 0,
  top: 0,
  width: "350px",
  height: "100%",
  background: "#fff",
  borderLeft: "1px solid #ddd",
  padding: "25px",
  boxShadow: "-4px 0 15px rgba(0,0,0,0.05)",
  zIndex: 100,
  overflowY: "auto",
};

const input = {
  width: "100%",
  padding: "10px",
  marginTop: "5px",
  marginBottom: "15px",
  border: "1px solid #e0e0e0",
  borderRadius: "6px",
  fontSize: "13px",
};

const card = {
  background: "#fff",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 4px 6px rgba(0,0,0,0.02)",
  border: "1px solid #eee",
};

const addBtn = {
  background: "#4caf50",
  color: "#fff",
  padding: "10px 24px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: "14px",
};

const previewBox = {
  border: "1px solid #eee",
  borderRadius: "10px",
  overflow: "hidden",
  marginBottom: "20px",
  background: "#fdfdfd",
};

const previewHeader = {
  padding: "8px 15px",
  background: "#f9f9f9",
  borderBottom: "1px solid #eee",
  fontSize: "11px",
  fontWeight: "600",
  color: "#888",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
};

const previewContent = {
  height: "180px",
  padding: "15px",
};

const modalFooterConfig = {
  display: "flex",
  justifyContent: "flex-end",
  gap: "10px",
  marginTop: "30px",
  paddingTop: "20px",
  borderTop: "1px solid #eee",
};

const cancelBtnConfig = {
  padding: "10px 20px",
  background: "#fff",
  border: "1px solid #e0e0e0",
  color: "#666",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: "14px",
};