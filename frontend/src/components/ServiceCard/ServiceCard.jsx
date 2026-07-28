import "./ServiceCard.css";
import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function ServiceCard({
  service,
  image,
  title,
  price,
  rating
}) {

  const navigate = useNavigate();

  const serviceImage =
    service?.image ||
    image ||
    "https://picsum.photos/400/250";

  const serviceTitle =
    service?.name ||
    title;

  const serviceDescription =
    service?.description ||
    "Professional home service";

  const servicePrice =
    service?.price ||
    price;

  const serviceRating =
    service?.rating ||
    rating ||
    "4.8";

  const handleBooking = () => {

    navigate("/booking", {

      state: {

        service: {

          name: serviceTitle,
          description: serviceDescription,
          price: servicePrice,
          image: serviceImage

        }

      }

    });

  };

  return (

    <div className="service-card">

      <img
        src={serviceImage}
        alt={serviceTitle}
      />

      <div className="service-content">

        <h2>{serviceTitle}</h2>

        <p>{serviceDescription}</p>

        <div className="service-bottom">

          <div className="rating">

            <FaStar className="star" />

            <span>{serviceRating}</span>

          </div>

          <h3>₹{servicePrice}</h3>

        </div>

        <button
          className="book-btn"
          onClick={handleBooking}
        >
          Book Now
        </button>

      </div>

    </div>

  );

}

export default ServiceCard;