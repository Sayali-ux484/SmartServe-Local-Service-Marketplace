import "./CTA.css";
import { motion } from "framer-motion";

function CTA() {
  return (
    <section className="cta">

      <motion.div
        className="cta-content"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
      >
        <h2>Need a Trusted Professional Today?</h2>

        <p>
          Find verified electricians, plumbers, carpenters,
          painters and many more with just a few clicks.
        </p>

        <div className="cta-buttons">
          <button className="cta-primary">
            Explore Services
          </button>

          <button className="cta-secondary">
            Become a Provider
          </button>
        </div>

      </motion.div>
    </section>
  );
}

export default CTA;