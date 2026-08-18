import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Navbar.css";
import logo from '../assets/logo.png'

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <nav className={scrolled ? "navbar scrolled" : "navbar"}>
    
      <div className="nav-container">

        <img
            src={logo}
            alt="Marvelous logo"
            className="logo"
          />

        
        <ul className="nav-links">
          <li>
            <a href ="/">
              HOME
            </a>
          </li>

          <li>
            <a href="/#about">
              ABOUT
            </a>
          </li>

          <li>
            <a href="/#skills">
              SKILLS
            </a>
          </li>

          <li>
            <a href="/#projects">
              PROJECTS
            </a>
          </li>

          <li>
            <a href="/#experience">
              EXPERIENCE
            </a>
          </li>

          <li>
            <NavLink to="/contact">
              CONTACT
            </NavLink>
          </li>
        </ul>

       
        <NavLink to="/Contact" className="talk-btn">
          LET'S TALK
        </NavLink>

      </div>
    </nav>
  );
}

export default Navbar;