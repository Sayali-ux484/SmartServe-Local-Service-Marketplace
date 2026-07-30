import { useEffect, useState } from "react";
import { getUserBookings } from "../../services/bookingService";
import "./Bookings.css";

function Bookings() {

  const [bookings, setBookings] = useState([]);

  useEffect(() => {

    loadBookings();

  }, []);

  const loadBookings = async () => {

    try {

      const email = localStorage.getItem("email");

      const response = await getUserBookings(email);

      setBookings(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="bookings-page">

      <h1>My Bookings</h1>

      {

        bookings.length === 0 ?

          <h2>No Bookings Found</h2>

          :

          bookings.map((booking) => (

            <div
              className="booking-card"
              key={booking.id}
            >

              <h2>{booking.serviceName}</h2>

              <p>

                <strong>Email :</strong>

                {booking.userEmail}

              </p>

              <p>

                <strong>Status :</strong>

                {booking.status}

              </p>

            </div>

          ))

      }

    </div>

  );

}

export default Bookings;