import { useState, useEffect } from "react";

export default function AddReportModal({ onClose, onSave }) {
  const [type, setType] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");

  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => setLocation(`${pos.coords.latitude.toFixed(6)},${pos.coords.longitude.toFixed(6)}`),
      (err) => console.log(err),
      { enableHighAccuracy: true }
    );
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!type || !description || !location) return alert("Fill all fields");
    onSave({ type, description, location });
  };

  return (
    <div style={{ position: "fixed", top:0,left:0,width:"100%",height:"100%", background:"rgba(0,0,0,0.5)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:100 }}>
      <form onSubmit={handleSubmit} style={{ background:"#fff", padding:"25px", borderRadius:"15px", minWidth:"300px", display:"flex", flexDirection:"column", gap:"10px" }}>
        <h2>Add Report</h2>
        <input type="text" placeholder="Type" value={type} onChange={e=>setType(e.target.value)} required />
        <input type="text" placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} required />
        <input type="text" placeholder="Location (lat,lng)" value={location} onChange={e=>setLocation(e.target.value)} required />
        <small>Detected location automatically filled.</small>
        <div style={{ display:"flex", justifyContent:"flex-end", gap:"10px", marginTop:"10px" }}>
          <button type="button" onClick={onClose}>Cancel</button>
          <button type="submit" style={{ background:"#2c3e50", color:"#fff" }}>Save</button>
        </div>
      </form>
    </div>
  );
}
