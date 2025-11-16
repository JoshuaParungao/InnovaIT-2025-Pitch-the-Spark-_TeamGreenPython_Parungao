import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = e => {
    e.preventDefault();
    if (onLogin(email,password)) navigate("/");
    else alert("Invalid email or password");
  };

  return (
    <div style={{ display:"flex", justifyContent:"center", alignItems:"center", height:"100vh", background:"#f5f6fa" }}>
      <form onSubmit={handleSubmit} style={{ padding:"30px", background:"#fff", borderRadius:"15px", boxShadow:"0 5px 15px rgba(0,0,0,0.1)", display:"flex", flexDirection:"column", gap:"15px", minWidth:"300px" }}>
        <h2>Login</h2>
        <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button type="submit" style={{ background:"#2c3e50", color:"#fff" }}>Login</button>
        <p style={{ fontSize:"14px" }}>Don't have an account? <Link to="/signup">Sign up</Link></p>
      </form>
    </div>
  );
}
