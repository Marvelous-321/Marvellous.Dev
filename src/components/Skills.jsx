import "./Skills.css";
import {motion}  from "motion/react"
import reacticon from "../assets/react.png"
import figmaicon from "../assets/figma.png"

import javascripticon from "../assets/javascript.png"
import javaicon from "../assets/java.png"
import htmlicon from "../assets/Html.png"
import tailwindicon from "../assets/tailwind.png"
import cssicon from "../assets/css.png"
import nodeicon from "../assets/node.png"
import pythonicon from "../assets/python.png"
import githubicon from "../assets/github.png"


function Skills() {
  const skills = [
    {
      name: "React",
      icon: reacticon,
    },
    {
      name: "JavaScript",
      icon: javascripticon,
    },
    {
      name: "HTML",
      icon: htmlicon,
    },
    {
      name: "CSS",
      icon: cssicon,
    },
    {
      name: "Tailwind",
      icon: tailwindicon,
    },
    {
      name: "Node.js",
      icon: nodeicon,
    },
    {
      name: "Python",
      icon: pythonicon,
    },
    {
      name: "Java",
      icon: javaicon,
    },
    {
      name: "Figma",
      icon: figmaicon,
    },
    {
      name: "Git & GitHub",
      icon: githubicon,
    },
  ];

  return (
    <section className="skills-section" id="skills">

      <div className="skills-container">

        {/* SECTION HEADER */}
        <div className="skills-header">


          <h2>MY TOOLBOX</h2>

        </div>


        
         <div className="skills-grid">

          {skills.map((skill, index) => (
            <motion.div className="skill-card"
             key={index}
             initial={{ opacity: 0, y:40}}
             whileInView={{ opacity: 1, y:0}}
             transition={{
              duration: 0.6,
              delay: index * 0.1,
             }}
             viewport={{once:true}}
            >

              <div className={`skill-icon & {skill.name=== "Git & GitHub" ? "github-icon" :""}`}>
                <img
                  src={skill.icon}
                  alt={`${skill.name} icon`}
                />
              </div>

              <h3>{skill.name}</h3>

            </motion.div>
          ))}

        </div>


        {/* BOTTOM MESSAGE */}
        <div className="skills-bottom">

          <p>
            Always learning new <span>technologies...</span>
          </p>

          <div className="skills-line"></div>

        </div>

      </div>

    </section>
  );
}

export default Skills;