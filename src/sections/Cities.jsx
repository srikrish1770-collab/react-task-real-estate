import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import CityCard from "../components/CityCard";
import { cities } from "../data/cities";

export default function Cities() {
  const [direction, setDirection] = useState("next");

  return (
    <section id="cities" className="bg-white py-20">
      <div className="container-x">
        <SectionHeading
          script="Explore"
          title="Cities"
          activeDirection={direction}
          onPrev={() => setDirection("prev")}
          onNext={() => setDirection("next")}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cities.map((city, i) => (
            <motion.div
              key={city.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <CityCard city={city} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
