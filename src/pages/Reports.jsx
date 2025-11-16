import { useNavigate } from "react-router-dom";

const hotlines = [
  { type: "Police", number: "0917-555-1234" },
  { type: "Fire Department", number: "0917-555-5678" },
  { type: "Medical Emergency / Ambulance", number: "0917-555-9012" },
  { type: "Barangay Hotline", number: "0917-555-3456" },
];

export default function Reports({ reports }) {
  const navigate = useNavigate();

  const handleClickReport = (r) => {
    navigate("/map", { state: { center: r.location } });
  };

  return (
    <div>
      <h1>Reports</h1>
      {reports.length === 0 ? <p>No reports yet.</p> :
        reports.map(r => (
          <div 
            key={r.id} 
            style={{ 
              background:"#fff", padding:"15px", margin:"15px 0", borderRadius:"10px",
              cursor:"pointer", boxShadow:"0 2px 10px rgba(0,0,0,0.05)" 
            }}
          >
            <div onClick={() => handleClickReport(r)}>
              <strong>{r.type}</strong>
              <p>{r.description}</p>
              {r.location && <small>📍 {r.location}</small>}
            </div>

            <div style={{ marginTop:"10px", paddingTop:"10px", borderTop:"1px solid #eee" }}>
              <strong>Emergency Hotlines:</strong>
              <ul style={{ listStyle:"none", paddingLeft:0, marginTop:"5px" }}>
                {hotlines.map((h,i) => (
                  <li key={i} style={{ margin:"5px 0" }}>
                    <a href={`tel:${h.number}`} style={{ color:"#e74c3c", textDecoration:"none", fontWeight:"500" }}>
                      {h.type}: {h.number}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))
      }
    </div>
  );
}
