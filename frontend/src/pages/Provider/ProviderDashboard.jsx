import { useEffect, useState } from "react";
import {
  getPendingBookings,
  acceptBooking,
  completeBooking
} from "../../services/bookingService";

function ProviderDashboard() {

  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {

    try {

      const response = await getPendingBookings();

      setBookings(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  const handleAccept = async (id) => {

    try {

      await acceptBooking(id);

      alert("Booking Accepted Successfully");

      loadBookings();

    } catch (error) {

      console.log(error);

      alert("Accept Failed");

    }

  };

  const handleComplete = async (id) => {

    try {

      await completeBooking(id);

      alert("Booking Completed Successfully");

      loadBookings();

    } catch (error) {

      console.log(error);

      alert("Complete Failed");

    }

  };

  return (

    <div style={{ padding: "40px" }}>

      <h1>Provider Dashboard</h1>

      {

        bookings.length === 0 ?

          <h2>No Pending Bookings</h2>

          :

          bookings.map((booking) => (

            <div
              key={booking.id}
              style={{
                border: "1px solid #ddd",
                marginBottom: "20px",
                padding: "20px",
                borderRadius: "10px",
                boxShadow: "0 5px 10px rgba(0,0,0,0.1)"
              }}
            >

              <h2>{booking.serviceName}</h2>

              <p><b>User Email :</b> {booking.userEmail}</p>

              <p><b>Address :</b> {booking.address}</p>

              <p><b>Booking Date :</b> {booking.bookingDate}</p>

              <p><b>Price :</b> ₹{booking.price}</p>

              <h3>Status : {booking.status}</h3>

              {booking.status === "PENDING" && (

                <button
                  onClick={() => handleAccept(booking.id)}
                  style={{
                    background: "green",
                    color: "white",
                    border: "none",
                    padding: "10px 20px",
                    borderRadius: "5px",
                    cursor: "pointer",
                    marginRight: "10px"
                  }}
                >
                  Accept
                </button>

              )}

              {booking.status === "ACCEPTED" && (

                <button
                  onClick={() => handleComplete(booking.id)}
                  style={{
                    background: "#2563EB",
                    color: "white",
                    border: "none",
                    padding: "10px 20px",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}
                >
                  Complete
                </button>

              )}

            </div>

          ))

      }

    </div>

  );

}

export default ProviderDashboard;