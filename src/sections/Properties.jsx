import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import PropertyCard from "../components/PropertyCard";
import { properties } from "../data/properties";

export default function Properties() {
  const [direction, setDirection] = useState("next");

  return (
    <section id="properties" className="bg-cream py-20">
      <div className="container-x">
        <SectionHeading
          script="Explore"
          title="Latest Property"
          activeDirection={direction}
          onPrev={() => setDirection("prev")}
          onNext={() => setDirection("next")}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property, i) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <PropertyCard property={property} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
