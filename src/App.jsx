import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Flights from "./pages/Flights";
import Bookings from "./pages/Bookings";

function App() {
  const [auth, setAuth] = useState({ token: null, role: null });

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (token) setAuth({ token, role });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setAuth({ token: null, role: null });
  };

  return (
    <>
      <Navbar
        isAuthenticated={!!auth.token}
        role={auth.role}
        onLogout={handleLogout}
      />

      <div className="container mt-4">
        <Routes>
          <Route
            path="/"
            element={auth.token ? <Navigate to="/flights" /> : <Login setAuth={setAuth} />}
          />
          <Route path="/register" element={<Register />} />
          <Route
            path="/flights"
            element={auth.token ? <Flights /> : <Navigate to="/" />}
          />
          <Route
            path="/bookings"
            element={auth.token ? <Bookings role={auth.role} /> : <Navigate to="/" />}
          />
        </Routes>
      </div>
    </>
  );
}

export default App;

