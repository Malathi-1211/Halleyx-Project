import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div style={sidebarStyle}>
      <h3 style={menuTitle}>Menu</h3>

      <div style={navLinks}>
        <Link 
          to="/" 
          style={isActive("/") ? activeLinkStyle : linkStyle}
        >
          <span style={iconStyle}>📊</span> Dashboard
        </Link>

        <Link 
          to="/table" 
          style={isActive("/table") ? activeLinkStyle : linkStyle}
        >
          <span style={iconStyle}>📋</span> Table
        </Link>
      </div>
    </div>
  );
}

const sidebarStyle = {
  width: "240px",
  height: "100vh",
  background: "#fdfdfd",
  borderRight: "1px solid #eee",
  padding: "30px 20px",
  boxSizing: "border-box",
};

const menuTitle = {
  margin: "0 0 30px 10px",
  fontSize: "18px",
  fontWeight: "700",
  color: "#333",
  letterSpacing: "0.5px",
};

const navLinks = {
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

const linkStyle = {
  display: "flex",
  alignItems: "center",
  padding: "12px 15px",
  borderRadius: "8px",
  color: "#666",
  textDecoration: "none",
  fontSize: "14px",
  fontWeight: "500",
  transition: "all 0.3s ease",
};

const activeLinkStyle = {
  ...linkStyle,
  background: "#f0fcf0",
  color: "#4caf50",
  fontWeight: "600",
  boxShadow: "0 2px 4px rgba(76, 175, 80, 0.1)",
};

const iconStyle = {
  marginRight: "12px",
  fontSize: "18px",
};

export default Sidebar;