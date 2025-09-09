import React, { useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config";
import "./Register.css";
import { useNavigate } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "", role: "passenger" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE_URL}/auth/register`, form);
      alert("Registered successfully");
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="auth-container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Username" value={form.username} onChange={(e)=>setForm({...form, username:e.target.value})} required />
        <input type="email" placeholder="Email" value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} required />
        <input type="password" placeholder="Password" value={form.password} onChange={(e)=>setForm({...form, password:e.target.value})} required />
        <select value={form.role} onChange={(e)=>setForm({...form, role:e.target.value})}>
          <option value="passenger">Passenger</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit" className="btn btn-success w-100">Register</button>
      </form>
    </div>
  );
}

export default Register;
