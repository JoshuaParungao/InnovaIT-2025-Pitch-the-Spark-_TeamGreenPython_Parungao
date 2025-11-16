import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useLocation } from "react-router-dom";

export default function MapPage({ reports }) {
  const location = useLocation();
  const defaultCenter = [15.034, 120.665]; // default center
  let center = defaultCenter;

  // Check if a report location was passed via state
  if (location.state && location.state.center) {
    const [lat,lng] = location.state.center.split(",").map(Number);
    center = [lat,lng];
  }

  return (
    <div style={{ height:"500px", borderRadius:"10px", overflow:"hidden" }}>
      <MapContainer center={center} zoom={16} style={{height:"100%", width:"100%"}}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {reports.map(r => {
          if (!r.location) return null;
          const [lat,lng] = r.location.split(",").map(Number);
          return (
            <Marker key={r.id} position={[lat,lng]}>
              <Popup>
                <strong>{r.type}</strong><br />
                {r.description}
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
