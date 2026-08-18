import { NavLink } from "react-router-dom";
import "./Hero.css";
import {
  FaLaptopCode,
  FaDownload,
 
} from "react-icons/fa";
import background from '../assets/background.png'
import { FaGithub, FaLinkedin,FaInstagram, } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";


function Hero() {
  return (
    <section className="hero"
    style={{backgroundImage:`url(${background})`}}
    >

    
      <div className="hero-overlay"></div>

      
      <div className="social-links">

        <a href="https://github.com/Marvelous" aria-label="GitHub">
         <FaGithub/>
        </a>

        <a href="#" aria-label="LinkedIn">
        <FaLinkedin/>
        </a>

        <a href="https://www.instagram.com/mshuri/" aria-label="Instagram">
          <FaInstagram/>
        </a>

        <a href="https://x.com/GimbaMarve15162" aria-label="Dribbble">
          <FaXTwitter/>
        </a>

      </div>

     
      <div className="hero-container">

        <div className="hero-content">

          <h1>
            MARVELLOUS
            <span>GIMBA</span>
          </h1>

          <div className="hero-role">
            <span className="role-line"></span>

            <h2>
              SOFTWARE <span>ENGINEER</span>
            </h2>

            <span className="role-line"></span>
          </div>

          <p>
            I build fast, mordern, and impatful digital experiences that turn ideas into functional products. 
            I combine clean code with thoughtful design to create websites and applications that are both beautiful and easy to use.
            <br />
           
          </p>

          <div className="hero-buttons">

            <a href="/#projects" className="primary-btn">
              EXPLORE MY WORK
            </a>
            <a href="/cv.pdf" className="secondary-btn">
              DOWNLOAD CV
               <span><FaDownload/></span>
            </a>
          
          </div>

        </div>

      </div>

      
      

    </section>
  );
}

export default Hero;