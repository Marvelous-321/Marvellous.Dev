import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  FaQuoteRight,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa6";

import "./Testimonials.css";
import testimonialimage1 from "../assets/testimonialimage1.png"
import testimonialimage2 from "../assets/testimonialimage2.png"
import testimonialimage3 from "../assets/testimonialimage3.png"
import testimonialimage4 from "../assets/testimonialimage4.png"



function Testimonials() {
  const testimonials = [
    {
      name: "Alex Johnson",
      role: "Client, Freelance Project",
      image: testimonialimage1,
       text: "Marvellous is a great developer to work with. He understood exactly what I wanted from the beginning and turned my ideas into a clean, functional, and professional website. He paid attention to the small details, communicated throughout the project, and made sure everything worked properly before delivery.",
    },
    {
      name: "Daniel Smith",
      role: "Project Manager",
      image: testimonialimage2,
      text: "Working with Marvellous was a great experience. He understood the project requirements quickly and was able to turn our ideas into a functional product. He was consistent, responsive, and open to feedback throughout the development process. The final result was better than we initially expected.",
  
    },
    {
      name: "Becca KingSon",
      role: "Startup Founder",
      image: testimonialimage3,
      text: "Marvellous is creative, dedicated, and always willing to learn. He brought fresh ideas to our project and paid close attention to the user experience and overall design. What impressed me most was his commitment to improving the project even after the main work was completed.",
    },
    {
      name: "David Williams",
      role: "Client",
      image: testimonialimage4,
       text: "I had a really good experience working with Marvellous. He is reliable, communicates clearly, and takes his work seriously. Whenever we encountered a problem, he was willing to look for a solution instead of giving up. I would definitely recommend him to anyone looking for a developer who cares about delivering quality work.",
    },
  ];

  const [current, setCurrent] = useState(0);

  const nextTestimonial = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const previousTestimonial = () => {
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const testimonial = testimonials[current];

  return (
    <section className="testimonials-section" id="testimonials">

      <div className="testimonials-container">

        
        <motion.div
          className="testimonials-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="testimonials-label">
            
          </div>

          <h2>WHAT PEOPLE SAY</h2>
        </motion.div>


        
        <div className="testimonials-content">

          
          <div className="testimonial-left">

            
            <button
              className="testimonial-arrow testimonial-arrow-left"
              onClick={previousTestimonial}
              aria-label="Previous testimonial"
            >
              <FaChevronLeft />
            </button>


            
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                className="testimonial-card"
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                transition={{ duration: 0.45 }}
              >

                
                <div className="testimonial-person">

                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                  />

                  <div>
                    <h3>{testimonial.name}</h3>
                    <p>{testimonial.role}</p>
                  </div>

                </div>


                
                <div className="testimonial-quote">
                  <p>"{testimonial.text}"</p>
                </div>


                
                <FaQuoteRight className="quote-icon" />

              </motion.div>
            </AnimatePresence>


            
            <button
              className="testimonial-arrow testimonial-arrow-right"
              onClick={nextTestimonial}
              aria-label="Next testimonial"
            >
              <FaChevronRight />
            </button>

          </div>


         
         
        </div>


        
        <div className="testimonial-dots">

          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`testimonial-dot ${
                current === index ? "active" : ""
              }`}
              onClick={() => setCurrent(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default Testimonials;