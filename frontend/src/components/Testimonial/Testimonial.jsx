import "./Testimonial.css";
import { FaStar } from "react-icons/fa";
import { motion } from "framer-motion";

const reviews = [
  {
    id: 1,
    name: "Rahul Patil",
    role: "Customer",
    image:
      "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Excellent electrician service. Arrived on time and completed the work professionally.",
  },
  {
    id: 2,
    name: "Sneha Joshi",
    role: "Customer",
    image:
      "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "Very affordable pricing and friendly professionals. Highly recommended!",
  },
  {
    id: 3,
    name: "Amit Sharma",
    role: "Customer",
    image:
      "https://randomuser.me/api/portraits/men/18.jpg",
    review:
      "Booking was simple and the carpenter did an amazing job. Will use SmartServe again.",
  },
];

function Testimonial() {
  return (
    <section className="testimonial">

      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        What Our Customers Say
      </motion.h2>

      <p className="testimonial-subtitle">
        Trusted by thousands of happy customers.
      </p>

      <div className="testimonial-container">

        {reviews.map((review, index) => (

          <motion.div
            className="testimonial-card"
            key={review.id}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >

            <img src={review.image} alt={review.name} />

            <h3>{review.name}</h3>

            <span>{review.role}</span>

            <div className="stars">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>

            <p>{review.review}</p>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Testimonial;