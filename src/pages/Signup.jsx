import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup({ onSignup }) {
  const [name,email,password,phone] = [useState(""),useState(""),useState(""),useState("")];
  const navigate = useNavigate();

  const handleSubmit = e => {
    e.preventDefault();
    if (onSignup(name[0],email[0],password[0],phone[0])) navigate("/");
    else alert("Email already exists");
  };

  return (
    <div style={{ display:"flex", justifyContent:"center", alignItems:"center", height:"100vh", background:"#f5f6fa" }}>
      <form onSubmit={handleSubmit} style={{ padding:"30px", background:"#fff", borderRadius:"15px", boxShadow:"0 5px 15px rgba(0,0,0,0.1)", display:"flex", flexDirection:"column", gap:"15px", minWidth:"300px" }}>
        <h2>Sign Up</h2>
        <input placeholder="Full Name" value={name[0]} onChange={e=>name[1](e.target.value)} required />
        <input placeholder="Email" value={email[0]} onChange={e=>email[1](e.target.value)} required />
        <input placeholder="Phone Number" value={phone[0]} onChange={e=>phone[1](e.target.value)} required />
        <input type="password" placeholder="Password" value={password[0]} onChange={e=>password[1](e.target.value)} required />
        <button type="submit" style={{ background:"#2c3e50", color:"#fff" }}>Sign Up</button>
        <p style={{ fontSize:"14px" }}>Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}
