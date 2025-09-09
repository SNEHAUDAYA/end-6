import React, { useEffect, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config";

function Bookings({ role }) {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/bookings`);
        setBookings(res.data);
      } catch (err) {
        console.error("Error fetching bookings:", err);
      }
    };
    fetchBookings();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`${API_BASE_URL}/bookings/${id}`, { status });
      setBookings(bookings.map(b => b._id === id ? { ...b, status } : b));
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  return (
    <div>
      <h2>Bookings</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Passenger</th>
            <th>Flight</th>
            <th>Date</th>
            <th>Passengers</th>
            <th>Status</th>
            {role === "admin" && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {bookings.map(b => (
            <tr key={b._id}>
              <td>{b.passengerName}</td>
              <td>{b.flightNumber}</td>
              <td>{new Date(b.journeyDate).toLocaleDateString()}</td>
              <td>{b.totalPassengers}</td>
              <td>{b.status}</td>
              {role === "admin" && (
                <td>
                  <button className="btn btn-success btn-sm me-2" onClick={() => updateStatus(b._id, "Approved")}>Approve</button>
                  <button className="btn btn-danger btn-sm" onClick={() => updateStatus(b._id, "Rejected")}>Reject</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Bookings;
