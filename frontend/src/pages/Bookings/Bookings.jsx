import "./Booking.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { createBooking } from "../../services/bookingService";

function Booking() {

  const navigate = useNavigate();
  const { state } = useLocation();

  const service = state?.service;

  const [formData, setFormData] = useState({

    address: "",
    bookingDate: ""

  });

  const handleChange = (e) => {

    setFormData({

      ...formData,
      [e.target.name]: e.target.value

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const booking = {

        userEmail: localStorage.getItem("email"),
        serviceName: service.name,
        price: service.price,
        address: formData.address,
        bookingDate: formData.bookingDate

      };

      await createBooking(booking);

      alert("Booking Created Successfully");

      navigate("/bookings");

    } catch (error) {

      console.log(error);

      alert("Booking Failed");

    }

  };

  if (!service) {

    return <h2>Service Not Found</h2>;

  }

  return (

    <div className="booking-page">

      <div className="booking-card">

        <h1>Book Service</h1>

        <h2>{service.name}</h2>

        <h3>₹ {service.price}</h3>

        <form onSubmit={handleSubmit}>

          <input

            type="text"

            name="address"

            placeholder="Enter Address"

            value={formData.address}

            onChange={handleChange}

            required

          />

          <input

            type="date"

            name="bookingDate"

            value={formData.bookingDate}

            onChange={handleChange}

            required

          />

          <button>

            Confirm Booking

          </button>

        </form>

      </div>

    </div>

  );

}

export default Booking;