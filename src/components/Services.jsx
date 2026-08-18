import { motion } from "motion/react";
import "./Services.css";

import {
  FaGlobe,
  FaMobileScreenButton,
  FaPenRuler,
  FaCloudArrowUp,
} from "react-icons/fa6";

function Services() {
  const services = [
    {
      icon: <FaGlobe />,
      title: "Web",
      subtitle: "Development",
      description: "Building responsive and modern websites",
    },
    {
      icon: <FaMobileScreenButton />,
      title: "Mobile",
      subtitle: "Development",
      description: "Building cross-platform mobile applications",
    },
    {
      icon: <FaPenRuler />,
      title: "UI/UX",
      subtitle: "Design",
      description: "Designing beautiful and user-friendly interfaces",
    },
    {
      icon: <FaCloudArrowUp />,
      title: "API",
      subtitle: "Development",
      description: "Building secure and scalable APIs",
    },
  ];

  return (
    <section className="services-section" id="services">
      <div className="services-container">

        {/* HEADER */}
        <motion.div
          className="services-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          
          <h2>WHAT I OFFER</h2>
        </motion.div>

       
        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              className="service-card"
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
            >
              {/* ICON */}
              <motion.div
                className="service-icon"
                whileHover={{
                  scale: 1.15,
                  rotate: 5,
                }}
                transition={{ duration: 0.2 }}
              >
                {service.icon}
              </motion.div>

              {/* TITLE */}
              <h3>{service.title}</h3>

              <h4>{service.subtitle}</h4>

              {/* DESCRIPTION */}
              <p>{service.description}</p>
            </motion.div>
          ))}
        </div>

        {/* BOTTOM LINE */}
        <motion.div
          className="services-bottom-line"
          initial={{ width: 0, opacity: 0 }}
          whileInView={{ width: "100%", opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
        />

      </div>
    </section>
  );
}

export default Services;