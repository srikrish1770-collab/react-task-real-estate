import { motion } from "framer-motion";
import { MapPin, DollarSign, Building2, Search } from "lucide-react";

const fields = [
  {
    icon: MapPin,
    label: "Location",
    value: "Ahmedabad, India",
  },
  {
    icon: DollarSign,
    label: "Price",
    value: "$1000 - $10,000",
  },
  {
    icon: Building2,
    label: "Type of Property",
    value: "Apartment",
  },
];

export default function SearchFilterBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative z-30 pt-10 md:pt-14"
    >
      <div className="container-x">
        <div className="bg-white rounded-2xl shadow-[0_25px_60px_-15px_rgba(11,26,51,0.25)] px-6 md:px-10 py-6 flex flex-col md:flex-row items-stretch md:items-center gap-6 md:gap-4">
          {fields.map((field, i) => (
            <div
              key={field.label}
              className={`flex items-center gap-3 flex-1 ${
                i !== 0 ? "md:border-l md:border-gray-200 md:pl-4" : ""
              }`}
            >
              <span className="w-10 h-10 rounded-full bg-cream flex items-center justify-center text-gold shrink-0">
                <field.icon size={18} />
              </span>
              <div>
                <p className="text-xs font-semibold text-navy">{field.label}</p>
                <p className="text-xs text-body-gray">{field.value}</p>
              </div>
            </div>
          ))}
          <button className="bg-gold hover:bg-gold-light transition-colors text-white text-sm font-medium rounded-xl px-8 py-3 flex items-center justify-center gap-2 whitespace-nowrap">
            <Search size={16} />
            Search
          </button>
        </div>
      </div>
    </motion.div>
  );
}
