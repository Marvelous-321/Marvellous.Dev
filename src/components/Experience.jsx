import "./Experience.css";
import experienceImage from "../assets/experience.png";
import {motion} from "motion/react"

function Experience() {
  const experiences = [
    {
      year: "2024 - Present",
      title: "Freelance Software Developer",
      description: "Building web and mobile applications, turning ideas into functional products while improving my development and problem-solving skills.",
    },
    {
      year: "2023 - 2024",
      title: "Frontend Developer Intern",
      description: "Worked on real projects, gaining hands-on experience with frontend deevelopment, responsive interfaces, and modern development tools.",
    },
    {
      year: "2022 - 2023",
      title: "Software Engineering Student",
      description: "Stsrted my academic journey in technology, learning programming fundamentals and building my first projects while developing a strong foundation in software engineering.",
    },
  ];

  return (
    <section className="experience-section" id="experience">

      <div className="experience-container">

        
        <motion.div 
        className="experience-header"
        initial={{ opacity:0, y: 40}}
        whileInView={{opacity: 1, y: 0}}
        transition={{duration:0.7}}
        viewport={{once:true}}
        >
          

          <h2>MY EXPERIENCE</h2>
        </motion.div>


        
        <div className="experience-content">

          {/* LEFT TIMELINE */}
          <div className="experience-timeline">

            {experiences.map((experience, index) => (
              <motion.div className="experience-item"
               key={index}
               initial={{opacity:0,x:-50}}
               whileInView={{opacity:1, x:0}}
               transition={{
                duration:0.6,
                delay: index * 0.2,
               }}
               viewport={{once:true}}
               >

                
                <div className="timeline-marker">
                  <span></span>
                </div>

                <div className="experience-info">

                  <h3>{experience.year}</h3>

                  <h4>{experience.title}</h4>

                  <p>{experience.description}</p>

                </div>

              </motion.div>
            ))}

          </div>


          
        </div>

      </div>

    </section>
  );
}

export default Experience;