import { useNavigate } from "react-router-dom";

export default function Profile({ user }) {
  const navigate = useNavigate();

  const handleClickReport = (r) => {
    navigate("/map", { state: { center: r.location } });
  };

  return (
    <div>
      <h1>Profile</h1>
      <img src={"https://scontent.fcrk1-4.fna.fbcdn.net/v/t39.30808-6/552615285_649239284917051_7654996811653712185_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeF9x-en_3ONzLyWqe-N9RvE_C9NQ6APYzr8L01DoA9jOo9oEdp7NsEkls8-7Lnsz4CPT3Ym6Jg73bwGd_0BipXv&_nc_ohc=sSVSsYDp74wQ7kNvwHBLxpX&_nc_oc=AdnkWGXAY-xGCqkGEjzBydSYLoRVKzhSXKrN25GdMien4pwmiZCW_JCW5KxAYwBO8XU&_nc_zt=23&_nc_ht=scontent.fcrk1-4.fna&_nc_gid=Vmg-uJ_HFvXUVrAZtuVJqw&oh=00_Afid0LEjt613kF-9PMFZMEe0pIfl2nli2gSlLqT_8hN3rQ&oe=691F31C1"} alt="" style={{ width:"100px", borderRadius:"50%" }} />
      <h2>{user.name}</h2>
      <p>📧 {user.email}</p>
      <p>📞 {user.phone}</p>

      <h2>Recent Reports</h2>
      {user.reports.length === 0 ? <p>No reports yet.</p> :
        user.reports.map(r => (
          <div
            key={r.id}
            onClick={() => handleClickReport(r)}
            style={{ background:"#fff", padding:"10px", margin:"10px 0", borderRadius:"10px", cursor:"pointer" }}
          >
            <strong>{r.type}</strong>
            <p>{r.description}</p>
            {r.location && (
              <small>📍 {r.location}</small>
            )}
          </div>
        ))
      }
    </div>
  );
}
