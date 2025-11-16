import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const features = [
  {
    title: "Real-time Reports",
    description: "Submit and view reports of crimes or incidents happening around you in real-time.",
    icon: "📢",
  },
  {
    title: "Interactive Map",
    description: "See all reported incidents on a map, with markers showing exact locations.",
    icon: "🗺️",
  },
  {
    title: "Profile & History",
    description: "Keep track of your past reports and view detailed info in your profile.",
    icon: "👤",
  },
  {
    title: "Easy to Use",
    description: "Simple interface for reporting incidents quickly with just a few clicks.",
    icon: "⚡",
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "40px", maxWidth: "1000px", margin: "0 auto" }}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: "center", marginBottom: "40px" }}
      >
        <h1 style={{ fontSize: "3rem", color: "#2c3e50" }}>Welcome to SafeRoute PH</h1>
        <p style={{ fontSize: "1.2rem", color: "#555", marginTop: "10px" }}>
          Stay safe, report incidents, and see real-time safety alerts around you.
        </p>
      </motion.div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {features.map((f, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05, boxShadow: "0 8px 20px rgba(0,0,0,0.15)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "15px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              cursor: "default",
              boxShadow: "0 3px 10px rgba(0,0,0,0.05)",
            }}
          >
            <div style={{ fontSize: "3rem", marginBottom: "15px" }}>{f.icon}</div>
            <h3 style={{ marginBottom: "10px", color: "#2c3e50" }}>{f.title}</h3>
            <p style={{ color: "#555", fontSize: "0.95rem" }}>{f.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: features.length * 0.2 + 0.3 }}
        style={{ textAlign: "center", marginTop: "50px" }}
      >
        <button
          onClick={() => navigate("/reports")}
          style={{
            background: "#2c3e50",
            color: "#fff",
            padding: "15px 30px",
            borderRadius: "10px",
            fontSize: "1rem",
            cursor: "pointer",
            boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
          }}
        >
          View Reports
        </button>
      </motion.div>
    </div>
  );
}
