import "./ServicesSection.css";
import ServiceCard from "../../components/ServiceCard/ServiceCard";

function ServicesSection() {

  const services = [

    {
      image:"https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=700",
      title:"Home Cleaning",
      price:29,
      rating:"4.9"
    },

    {
      image:"https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=700",
      title:"Plumbing",
      price:39,
      rating:"4.8"
    },

    {
      image:"https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=700",
      title:"Electrician",
      price:25,
      rating:"4.7"
    },

    {
      image:"https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=700",
      title:"Painting",
      price:59,
      rating:"4.9"
    }

  ];

  return (

    <section className="services-section">

      <div className="section-title">

        <h2>Popular Services</h2>

        <p>
          Book our most requested home services in just a few clicks.
        </p>

      </div>

      <div className="services-grid">

        {services.map((service,index)=>(

          <ServiceCard
            key={index}
            image={service.image}
            title={service.title}
            price={service.price}
            rating={service.rating}
          />

        ))}

      </div>

    </section>

  );

}

export default ServicesSection;