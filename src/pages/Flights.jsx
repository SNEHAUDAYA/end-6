import React, { useEffect, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config";

function Flights() {
  const [flights, setFlights] = useState([]);

  useEffect(() => {
    const fetchFlights = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/flights`);
        setFlights(res.data);
      } catch (err) {
        console.error("Error fetching flights:", err);
      }
    };
    fetchFlights();
  }, []);

  return (
    <div>
      <h2>Available Flights</h2>
      <div className="row">
        {flights.map(f => (
          <div className="col-md-4 mb-3" key={f._id}>
            <div className="card shadow">
              <div className="card-body">
                <h5 className="card-title">{f.flightName}</h5>
                <p>{f.from} → {f.to}</p>
                <p><strong>Date:</strong> {new Date(f.journeyDateTime).toLocaleString()}</p>
                <p><strong>Flight No:</strong> {f.flightNumber}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Flights;
