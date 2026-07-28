import "./Categories.css";

import CategoryCard from "../../components/CategoryCard/CategoryCard";

import {
  FaBolt,
  FaPaintRoller,
  FaSnowflake,
  FaBroom,
  FaHammer,
  FaTools,
} from "react-icons/fa";

function Categories() {
  return (
    <section className="categories">

      <h2>Popular Categories</h2>

      <p>
        Choose from our most requested professional services.
      </p>

      <div className="category-grid">

        <CategoryCard
          icon={<FaBolt />}
          title="Electrician"
        />

        <CategoryCard
          icon={<FaTools />}
          title="Plumber"
        />

        <CategoryCard
          icon={<FaPaintRoller />}
          title="Painter"
        />

        <CategoryCard
          icon={<FaHammer />}
          title="Carpenter"
        />

        <CategoryCard
          icon={<FaSnowflake />}
          title="AC Repair"
        />

        <CategoryCard
          icon={<FaBroom />}
          title="Cleaning"
        />

      </div>

    </section>
  );
}

export default Categories;