import React from "react";
import "./Footer.css";
import {motion} from "motion/react";

import {
  FaGithub,
  FaLinkedinIn,
  FaTwitter,
  FaInstagram,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaRocket,
  FaArrowRight,
} from "react-icons/fa";

import logo from "../assets/logo.png";
import { FaBolt } from "react-icons/fa6";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        
        <motion.div
        className="footer-about"
        initial={{opacity:0, y:50}}
        whileInView={{opacity:1, y:0}}
        viewport={{once: true, amount:0.3}}
        transition={{duration:0.8}}
        >

          <img src={logo} alt="MG Logo" className="footer-logo" />

          <h2>Marvellous Gimba</h2>

          <h3>SOFTWARE ENGINEER</h3>

          <div className="footer-line"></div>

          <p>
            Building modern digital experiences through code,
            creativity, and problem-solving.
          </p>

          
          <div className="footer-socials">

            <a href="#" aria-label="GitHub">
              <FaGithub />
            </a>

            <a href="#" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>

            <a href="#" aria-label="Twitter">
              <FaTwitter />
            </a>

            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>

          </div>

        </motion.div>


      
        <motion.div 
        className="footer-contact"
        initial={{opacity:0, y:50}}
        whileInView={{opacity:1, y:0}}
        viewport={{once: true, amount:0.3}}
        transition={{duration:0.8}}
        >
          

          <div className="footer-title">

            <div className="title-icon">
              <FaEnvelope />
            </div>

            <h2>LET'S CONNECT</h2>

          </div>

          <div className="footer-line"></div>

          <p>
            Have an idea, project, or opportunity?
            <br />
            I'd love to hear from you.
          </p>


          <div className="contact-item">

            <div className="contact-icon">
              <FaEnvelope />
            </div>

            <div>
              <h4>Email</h4>
              <span>marvelousgimba243@email.com</span>
            </div>

          </div>


          <div className="contact-item">

            <div className="contact-icon">
              <FaPhone />
            </div>

            <div>
              <h4>Phone</h4>
              <span>+234 9046973266</span>
            </div>

          </div>


          <div className="contact-item">

            <div className="contact-icon">
              <FaMapMarkerAlt />
            </div>

            <div>
              <h4>Location</h4>
              <span>Abuja, Nigeria</span>
            </div>

          </div>

        </motion.div>


        
        <motion.div
        className="footer-project"
        initial={{opacity:0, y:50}}
        whileInView={{opacity:1, y:0}}
        viewport={{once: true, amount:0.3}}
        transition={{duration:0.8}}
        >

          <div className="footer-title">

            <div className="title-icon">
              <FaRocket />
            </div>

            <h2>HAVE A PROJECT IN MIND?</h2>

          </div>

          <div className="footer-line"></div>

          <p>
            Let's turn your idea into
            <br />
            something amazing.
          </p>

          <a href="/Contact" className="footer-talk">
            LET'S TALK
            <FaArrowRight />
          </a>

        </motion.div>

      </div>


     
      <motion.div
       className="footer-bottom"
        initial={{opacity:0, y:50}}
        whileInView={{opacity:1, y:0}}
        viewport={{once: true, amount:0.3}}
        transition={{duration:0.8}}
        >

        <p>
          © 2026 Marvellous Gimba. All rights reserved.
        </p>

        <p>
          Designed & Developed by
          <span> Marvellous</span> <FaBolt />
        </p>

      </motion.div>

    </footer>
  );
}

export default Footer;