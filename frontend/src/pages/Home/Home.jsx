import Hero from "../../components/Hero/Hero";
import Categories from "../../sections/Categories/Categories";
import WhyChoose from "../../components/WhyChoose/WhyChoose";
import ServicesSection from "../../sections/ServicesSection/ServicesSection";
import HowItWorks from "../../components/HowItWorks/HowItWorks";
import Testimonial from "../../components/Testimonial/Testimonial";
import Stats from "../../components/Stats/Stats";
import CTA from "../../components/CTA/CTA";

function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <WhyChoose />
      <ServicesSection />
      <HowItWorks />
      <Testimonial />
      <Stats />
      <CTA />
    </>
  );
}

export default Home;