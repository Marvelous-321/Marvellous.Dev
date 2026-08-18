import "./Projects.css";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";


import fitnessImage from "../assets/fitness.png";
import ecommerceImage from "../assets/ecommerce.png";
import taskImage from "../assets/task.png";
import project4Image from "../assets/project4.png";
import project5Image from "../assets/project5.png";
import project6Image from "../assets/project6.png";

function Projects() {
  const projects = [
    {
      title: "FITNESS TRACKER",
      image: fitnessImage,
      description:
        "A full stack fitness tracking application built with React and Node.js.",
    },
    {
      title: "E-COMMERCE WEB",
      image: ecommerceImage,
      description:
        "A modern e-commerce website with an amazing user experience.",
    },
    {
      title: "TASK MANAGER",
      image: taskImage,
      description:
        "A productivity app to organize tasks and boost productivity.",
    },
    {
      title: "Personal Finance Tracker",
      image: project4Image,
      description:
        "A personal finance application that helps users track income, monitor expenses, and maintain better control over their spending.",
    },
    {
      title: "Real Estate Management Platform",
      image: project5Image,
      description:
        "A property management platform where users can discover properties, view detailed listings, contact agents, and manage property information.",
    },
    {
      title: "AI-Powered Customer Support System",
      image: project6Image,
      description:
        "An intelligent customer support platform that uses AI to answer common questions, manage conversations, and help businesses respond to customers more efficiently.",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  
  const slides = [projects.slice(0, 3), projects.slice(3, 6)];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        
        <motion.div
          className="projects-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div>
            
            <h2>FEATURED PROJECTS</h2>
          </div>

          
        </motion.div>

        
        <div className="projects-slider">

          
          <button
            className="slider-arrow left-arrow"
            onClick={previousSlide}
            aria-label="Previous projects"
          >
            &#10094;
          </button>

          <AnimatePresence mode="wait">
            <motion.div
             
              className="projects-grid"
               key={currentSlide}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.45 }}
            >
              {slides[currentSlide].map((project, index) => (
                <motion.div
                  className="project-card"
                  key={project.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                >
                  
                  <div className="project-image">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                    />
                  </div>

                  
                  <motion.div
                  className="project-info"
                  initial={{opacity:0, y:50}}
                  whileInView={{opacity:1, y:0}}
                  viewport={{once: true, amount:0.3}}
                  transition={{duration:0.8}}
                  >
                    <h3>{project.title}</h3>

                    <p>{project.description}</p>

                    
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          
          <button
            className="slider-arrow right-arrow"
            onClick={nextSlide}
            aria-label="Next projects"
          >
            &#10095;
          </button>

        </div>

        
        <div className="project-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`project-dot ${
                currentSlide === index ? "active" : ""
              }`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to project slide ${index + 1}`}
            ></button>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;