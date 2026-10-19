import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface Service {
  title: string;
  description: string;
}

const services: Service[] = [
  {
    title: "Full Stack Web Development",
    description:
      "End-to-end web applications with React, Node.js and Java / Spring Boot, from front-end interfaces to backend APIs.",
  },
  {
    title: "Wordpress & WooCommerce",
    description:
      "Custom Wordpress websites and WooCommerce online stores tailored to each business.",
  },
  {
    title: "Wix Studio Websites",
    description:
      "Design-forward business and agency websites built with Wix Studio.",
  },
  {
    title: "Framer Websites",
    description:
      "Fast, animated marketing and portfolio sites built visually with Framer.",
  },
  {
    title: "Workflow Automation",
    description:
      "Automations with n8n and AI-assisted tools like Claude to streamline repetitive tasks.",
  },
];

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className="w-full flex flex-col items-center gap-10 px-4 py-10"
      style={{ minHeight: "calc(100vh - 6rem)" }}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 50 }}
      transition={{ duration: 0.8 }}
    >
      <motion.h1
        className="text-white text-3xl sm:text-4xl mb-6 self-start"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Services
      </motion.h1>

      <motion.div
        className="w-full max-w-screen-lg grid grid-cols-1 sm:grid-cols-2 gap-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        {services.map((service) => (
          <motion.div
            key={service.title}
            className="bg-button rounded-2xl p-6 border border-[#00DF70]/30 flex flex-col gap-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
            transition={{ duration: 0.4, delay: 0.6 }}
          >
            <p className="text-secondary text-lg sm:text-xl font-semibold">
              {service.title}
            </p>
            <p className="text-gray-300 text-sm sm:text-base">
              {service.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Services;
