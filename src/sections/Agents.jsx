import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import AgentCard from "../components/AgentCard";
import { agents } from "../data/agents";

export default function Agents() {
  return (
    <section
      id="agents"
      className="bg-white py-16 sm:py-18 md:py-20"
    >
      <div className="container-x">

        {/* SECTION HEADING */}
        <SectionHeading
          script="Explore"
          title="Our Agents"
        />

        {/* AGENTS GRID */}
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4

            gap-y-16
            gap-x-5

            sm:gap-y-8
            sm:gap-x-6

            lg:gap-6
          "
        >
          {agents.map((agent, i) => (
            <motion.div
              key={agent.id}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.5,
                delay: i * 0.08,
              }}
              className="w-full"
            >
              <AgentCard agent={agent} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}