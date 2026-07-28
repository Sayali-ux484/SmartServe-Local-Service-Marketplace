import "./Hero.css";
import { FaSearch } from "react-icons/fa";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero">

      {/* Left Section */}

      <div className="hero-left">

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Find Trusted <span>Local Services</span> Near You
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Book verified electricians, plumbers, carpenters,
          painters, cleaners and many more professionals with
          just a few clicks.
        </motion.p>

        <motion.div
          className="search-box"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <input
            type="text"
            placeholder="Search for services..."
          />

          <button>
            <FaSearch style={{ marginRight: "8px" }} />
            Search
          </button>
        </motion.div>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <button className="primary">
            Explore Services
          </button>

          <button className="secondary">
            Become a Provider
          </button>
        </motion.div>

      </div>

      {/* Right Section */}

      <motion.div
        className="hero-right"
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <img
          src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=900"
          alt="Local Service Professionals"
          loading="lazy"
        />
      </motion.div>

    </section>
  );
}

export default Hero;