import { motion } from "motion/react";
import "./Journey.css";
import journeybf from "../assets/journey.png";
import React, {useEffect, useState } from "react";

import {
  FaLightbulb,
  FaCode,
  FaLaptopCode,
  FaRocket,
  FaStar,
} from "react-icons/fa6";
import { FaGem, FaTerminal } from "react-icons/fa";

function Journey() {
  const [activeIndex, setActiveIndex] = useState(0);

useEffect(() => {
  const items = document.querySelectorAll(".timeline-item");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = [...items].indexOf(entry.target);
          setActiveIndex(index);
        }
      });
    },
    {
      threshold: 0.5,
      rootMargin:"-35% 0px -35px 0px"
    }
  );

  items.forEach((item) => observer.observe(item));

  return () => observer.disconnect();
}, []);
  const journeyData = [
    {
      year: "2022",
      icon: <FaLightbulb />,
      text: "My journey began with curiosity about technology. I started exploring computers, learning how software works, and discovering the exciting world of coding. This was the beginning of my interest in building things with technology.",
    },
    {
      year: "2023",
      icon: <FaCode />,
      text: "I focused on learning programming fundamentals and understanding how different programming concepts work. I started building small projects, practicing regularly, and improving my problem-solving and logical thinking skills.",
    },
    {
      year: "2024",
      icon: <FaLaptopCode />,
      text: "I began creating more serious projects while exploring web development, UI/UX design, and different technologies. I learned how to turn ideas into functional interfaces and started paying more attention to both design and user experience.",
    },
    {
      year: "2025",
      icon: <FaRocket />,
      text: "I challenged myself with bigger and more complex projects, working with different tools, frameworks, and programming languages. Along the way, I learned from mistakes, solved difficult problems, and became more confident in my ability to develop real-world applications.",
    },
    {
      year: "Now",
      icon: <FaStar />,
      text: "I'm continuing to learn, build, and grow as a software engineer. I'm improving my skills through personal projects, academic work, and hands-on experience while exploring new technologies and working toward becoming a highly skilled and well-rounded developer.",
    },
  ];

  return (
    <section
      className="journey-section"
      style={{ backgroundImage: `url(${journeybf})` }}
    >
      <div className="journey-glow"></div>

      <div className="journey-container">

        
        <div className="journey-content">

          
          <motion.div
            className="journey-heading"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h2>MY JOURNEY</h2>
          </motion.div>

         
          <motion.div
            className="journey-timeline"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="timeline-line"
            style={{
              "--progress": `${(activeIndex/(journeyData.length - 1))* 100}%`,
            }}
            >

            </div>

            {journeyData.map((item, index) => (
              <motion.div
                className={`timeline-item ${journeyData.indexOf(item)=== activeIndex? "active":""}`}
                key={item.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
              >
                
                <div className="timeline-dot">
                  <span>{item.icon}</span>
                </div>

               <div className="yearr">
                <h3>{item.year}</h3>

                
                <p>{item.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          
          <motion.p
            className="journey-description"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            viewport={{ once: true }}
          >
            The{" "}
            <span className="class">Journey</span> continues as I take on
            new challenges, explore emerging technologies, and turn creative
            ideas into meaningful projects while constantly pushing myself to
            grow as a developer.
          </motion.p>

        </div>
      </div>
    </section>
  );
}

export default Journey;