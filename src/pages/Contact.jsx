import { motion } from "motion/react";
import { supabase } from "../supabaseClient";
import { useState } from "react";
import {
  FaEnvelope,
  FaPhone,
  FaLocationDot,
  FaClock,
  FaPaperPlane,
  FaBolt,
  FaShieldHalved,
  FaUsers,
  FaArrowRight,
} from "react-icons/fa6";

import "./Contact.css";

function Contact() {
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("sending");

    const formData = new FormData(e.target);

    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    try {
      const { data, error } = await supabase.functions.invoke(
        "send-email",
        {
          body: {
            name,
            email,
            subject,
            message,
          },
        }
      );

      if (error) {
        console.error("SUPABASE ERROR",error);
        alert(error.message)
        setStatus("error");

        setTimeout(() => {
          setStatus(null);
        }, 5000);

        return;
      }

      console.log(data);

      setStatus("success");

      e.target.reset();

      setTimeout(() => {
        setStatus(null);
      }, 5000);
    } catch (error) {
      console.error(error);

      setStatus("error");

      setTimeout(() => {
        setStatus(null);
      }, 5000);
    }
  };

  return (
    <section className="contact-page">

      <div className="contact-glow contact-glow-one"></div>
      <div className="contact-glow contact-glow-two"></div>

      <div className="contact-container">

        <motion.div
          className="contact-intro"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <h1>
            LET'S WORK
            <span>TOGETHER.</span>
          </h1>

          <p className="contact-description">
            Have a project in mind? Let's turn your idea into something
            amazing. I'm always open to new opportunities, collaborations
            and conversations.
          </p>

          <div className="contact-quick-actions">

            <a
              href="mailto:marvellousgimba@gmail.com"
              className="quick-contact"
            >
              <div className="quick-icon">
                <FaEnvelope />
              </div>

              <div>
                <h3>Email Me</h3>
                <p>I'll get back to you soon.</p>
              </div>

              <FaArrowRight className="quick-arrow" />
            </a>

            <a
              href="tel:+2349146973266"
              className="quick-contact"
            >
              <div className="quick-icon">
                <FaPhone />
              </div>

              <div>
                <h3>Call Me</h3>
                <p>Let's talk directly.</p>
              </div>

              <FaArrowRight className="quick-arrow" />
            </a>

          </div>

          <div className="contact-info">

            <div className="info-line"></div>

            <div className="contact-info-item">
              <div className="info-icon">
                <FaEnvelope />
              </div>

              <div>
                <span>EMAIL</span>
                <p>marvelousgimba243@gmail.com</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="info-icon">
                <FaPhone />
              </div>

              <div>
                <span>PHONE</span>
                <p>+234 9146973266</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="info-icon">
                <FaLocationDot />
              </div>

              <div>
                <span>LOCATION</span>
                <p>Abuja, Nigeria</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="info-icon">
                <FaClock />
              </div>

              <div>
                <span>BUSINESS HOURS</span>
                <p>24 / 7</p>
              </div>
            </div>

          </div>

          <div className="contact-decoration">
            <span>Let's</span>
            <span>Build</span>
            <span>Something</span>
            <span>Amazing</span>
          </div>

        </motion.div>

        <motion.div
          className="contact-form-wrapper"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >

          <div className="form-header">
            <p>SEND ME A MESSAGE</p>

            <h2>Tell me about your project</h2>

            <span>
              Fill out the form below and I'll get back to you as soon
              as possible.
            </span>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <div className="form-row">

              <div className="input-box">
                <FaUsers />

                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                />
              </div>

              <div className="input-box">
                <FaEnvelope />

                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  required
                />
              </div>

            </div>

            <div className="input-box">

              <FaArrowRight />

              <select
                name="subject"
                defaultValue=""
                required
              >
                <option value="" disabled>
                  Select a subject
                </option>

                <option value="web">
                  Web Development
                </option>

                <option value="mobile">
                  Mobile Development
                </option>

                <option value="uiux">
                  UI/UX Design
                </option>

                <option value="api">
                  API Development
                </option>

                <option value="other">
                  Other
                </option>
              </select>

            </div>

            <div className="textarea-box">

              <FaEnvelope />

              <textarea
                name="message"
                placeholder="Your Message"
                required
              ></textarea>

            </div>


            {/* MESSAGE STATUS */}
            {status && (
              <motion.div
                className={`form-status ${status}`}
                initial={{
                  opacity: 0,
                  y: -30,
                  scale: 0.95,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: -30,
                  scale: 0.95,
                }}
                transition={{
                  duration: 0.4,
                }}
              >

                {status === "sending" && (
                  <>
                    <span className="status-icon">↻</span>

                    <div>
                      <strong>Sending message...</strong>
                      <p>Please wait a moment.</p>
                    </div>
                  </>
                )}

                {status === "success" && (
                  <>
                    <span className="status-icon">✓</span>

                    <div>
                      <strong>Message sent successfully!</strong>
                      <p>
                        Thanks for reaching out. I'll get back to you soon.
                      </p>
                    </div>
                  </>
                )}

                {status === "error" && (
                  <>
                    <span className="status-icon">!</span>

                    <div>
                      <strong>Message couldn't be sent</strong>
                      <p>
                        Please try again in a moment.
                      </p>
                    </div>
                  </>
                )}

              </motion.div>
            )}


            <motion.button
              type="submit"
              className="contact-submit"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              <FaPaperPlane />

              <span>SEND MESSAGE</span>

              <FaArrowRight />
            </motion.button>

          </form>

        </motion.div>

        <motion.div
          className="contact-features"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >

          <div className="contact-feature">

            <div className="feature-icon">
              <FaBolt />
            </div>

            <h3>Fast Response</h3>

            <p>
              I reply quickly and keep communication clear.
            </p>

          </div>

          <div className="contact-feature">

            <div className="feature-icon">
              <FaShieldHalved />
            </div>

            <h3>Real Solutions</h3>

            <p>
              Practical, creative and results-focused solutions.
            </p>

          </div>

          <div className="contact-feature">

            <div className="feature-icon">
              <FaUsers />
            </div>

            <h3>Open to Opportunities</h3>

            <p>
              Whether it's a project, collaboration or just a chat —
              I'm all in.
            </p>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Contact;