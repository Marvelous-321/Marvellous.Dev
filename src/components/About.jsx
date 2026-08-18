import { motion } from "motion/react";
import aboutimage from "../assets/about.jpg"
import {
  FaLaptopCode,
  FaBriefcase,
  FaCode,
  FaHeart,
  FaMoneyBill,
  FaDelicious,
  FaDeskpro,
  FaTrophy,
  FaBullseye,
} from "react-icons/fa";
import "./About.css";
import { FaBolt, FaBullhorn, FaRightFromBracket, FaRProject } from "react-icons/fa6";

function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-container">
      <motion.div
        className="about-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
       
      </motion.div>

      
      <div className="about-main">

        
        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>
            WHO IS
            <br />
            <span>MARVELLOUS?</span>
          </h2>

          <p>
            I'm a passonate Software Engineer who enjoys turning ideas into modern, impactful digital experience. I build web and mobile applicaions with clean code, thoughtful design, and a strong focus on creating products that are both functional and easy to use.
          </p>

          <p>
            I enjoy building web and mobile applications
            that solve real-world problems and create
            amazing user experiences.
          </p>

          <div className="signature">
            Marvellou$ Gimba
          </div>
        </motion.div>

      
        <motion.div
          className="about-image-wrapper"
          initial={{ opacity: 0, x: 70 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
        >
          <div className="image-frame-back"></div>

          <div className="image-frame">
            <img
              src={aboutimage}
              alt=" Gimba"
            />

            <div className="image-footer">
              <span>
                <i></i>
                FOCUSED
              </span>

              <div className="status-line"></div>

              <b></b>
            </div>
          </div>
        </motion.div>

      </div>

      
      <motion.div
        className="about-stats"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >

        <div className="stat">
          <FaLaptopCode />

          <strong>2+</strong>
          <span>Years Coding</span>
        </div>

        <div className="stat">
          <FaBriefcase />

          <strong>9+</strong>
          <span>Projects Completed</span>
        </div>

        <div className="stat">
          <FaCode />

          <strong>5+</strong>
          <span>Technologies</span>
        </div>

        <div className="stat">
          <FaBolt />

          <strong>100%</strong>
          <span>Dedication</span>
        </div>

      </motion.div>
      </div>

    </section>
  );
}

export default About;