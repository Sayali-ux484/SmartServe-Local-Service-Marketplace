import { useEffect, useState } from "react";
import { getAllServices } from "../../services/serviceService";
import ServiceCard from "../../components/ServiceCard/ServiceCard";
import "./Services.css";

function Services() {

  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const response = await getAllServices();
      setServices(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="services-page">

      <div className="services-header">

        <h1>Our Services</h1>

        <p>
          Find trusted professionals for your home services.
        </p>

      </div>

      <div className="search-box">

        <input
          type="text"
          placeholder="Search services..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <div className="services-grid">

        {filteredServices.length > 0 ? (

          filteredServices.map((service) => (

            <ServiceCard
              key={service.id}
              service={service}
            />

          ))

        ) : (

          <h2>No Services Found</h2>

        )}

      </div>

    </div>
  );
}

export default Services;  