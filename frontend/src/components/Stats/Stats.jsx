import "./Stats.css";
import {
  FaUsers,
  FaTools,
  FaCalendarCheck,
  FaStar,
} from "react-icons/fa";

function Stats() {

  const stats = [
    {
      icon: <FaUsers />,
      value: "10,000+",
      title: "Happy Customers",
    },
    {
      icon: <FaTools />,
      value: "500+",
      title: "Verified Providers",
    },
    {
      icon: <FaCalendarCheck />,
      value: "25,000+",
      title: "Bookings Completed",
    },
    {
      icon: <FaStar />,
      value: "4.9",
      title: "Average Rating",
    },
  ];

  return (
    <section className="stats">

      <div className="stats-title">
        <h2>Trusted by Thousands</h2>
        <p>SmartServe is growing every day.</p>
      </div>

      <div className="stats-grid">

        {stats.map((item, index) => (

          <div className="stat-card" key={index}>

            <div className="stat-icon">
              {item.icon}
            </div>

            <h3>{item.value}</h3>

            <p>{item.title}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Stats;