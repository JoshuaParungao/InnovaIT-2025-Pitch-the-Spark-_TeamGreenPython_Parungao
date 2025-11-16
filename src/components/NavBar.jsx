import { Link, useLocation } from "react-router-dom";

export default function NavBar({ currentUser, setCurrentUser }) {
  const location = useLocation();

  const linkStyle = (path) => ({
    marginRight: "20px",
    textDecoration: "none",
    color: location.pathname === path ? "#2c3e50" : "#555",
    fontWeight: location.pathname === path ? "600" : "400",
  });

  const handleLogout = () => setCurrentUser(null);

  return (
    <nav style={{ display: "flex", alignItems: "center", padding: "15px 20px", background: "#fff", boxShadow: "0 3px 10px rgba(0,0,0,0.05)" }}>
      <Link style={linkStyle("/")} to="/">Home</Link>
      <Link style={linkStyle("/reports")} to="/reports">Reports</Link>
      <Link style={linkStyle("/map")} to="/map">Map</Link>
      <Link style={linkStyle("/profile")} to="/profile">Profile</Link>
      <button onClick={handleLogout} style={{ marginLeft: "auto", padding: "5px 10px", borderRadius: "6px", border: "none", background: "#e74c3c", color: "white", cursor: "pointer" }}>Logout</button>
    </nav>
  );
}
