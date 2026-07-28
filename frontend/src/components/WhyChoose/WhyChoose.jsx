import "./WhyChoose.css";

import {
  FaUserCheck,
  FaBolt,
  FaMoneyBillWave,
  FaHeadset,
} from "react-icons/fa";

import { motion } from "framer-motion";

const features = [
  {
    icon: <FaUserCheck />,
    title: "Verified Professionals",
    desc: "Every service provider is verified and trusted.",
  },
  {
    icon: <FaBolt />,
    title: "Fast Booking",
    desc: "Book your required service within a few clicks.",
  },
  {
    icon: <FaMoneyBillWave />,
    title: "Affordable Pricing",
    desc: "Transparent pricing with no hidden charges.",
  },
  {
    icon: <FaHeadset />,
    title: "24/7 Support",
    desc: "Dedicated customer support whenever you need help.",
  },
];

function WhyChoose() {
  return (
    <section className="why">

      <div className="why-title">

        <h2>Why Choose SmartServe?</h2>

        <p>
          We connect you with trusted professionals to make
          your everyday services simple, fast and reliable.
        </p>

      </div>

      <div className="why-grid">

        {features.map((item, index) => (

          <motion.div
            key={index}
            className="why-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            viewport={{ once: true }}
          >

            <div className="why-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.desc}</p>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default WhyChoose;