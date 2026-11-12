import React, { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";

// Assets
import profileImg from "./assets/Sachin.png";
import portfolioImg from "./assets/portfolio.png";
import skillswapImg from "./assets/skillswap.png";
import evImg from "./assets/evWebsite.png";
import studySyncImg from "./assets/StudySync.png";
import githubIcon from "./assets/github.png";
import linkedinIcon from "./assets/linkedin.png";
import leetcodeIcon from "./assets/leetcode.png";
import instagramIcon from "./assets/instagram.png";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [skillsVisible, setSkillsVisible] = useState(false);



  // Refs
  const cursorRef = useRef(null);
  const formRef = useRef(null);
  const skillsRef = useRef(null);

  // 1. Navbar Scroll Effect & Active Section Tracking
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section
      const sections = ["hero", "about", "work", "skills", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 2. Custom Cursor Tracking
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const handleMouseMove = (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.closest("a") ||
        target.closest("button") ||
        target.closest("input") ||
        target.closest("textarea") ||
        target.closest(".project-card") ||
        target.closest(".nav-link") ||
        target.closest(".hamburger")
      ) {
        cursor.classList.add("hovered");
      } else {
        cursor.classList.remove("hovered");
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);



  // 4. Scroll Reveal & Skills Bar Trigger
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    revealElements.forEach((el) => observer.observe(el));

    // Skill bar trigger observer
    const skillsSection = skillsRef.current;
    let skillsObserver;
    if (skillsSection) {
      skillsObserver = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            setSkillsVisible(true);
          }
        },
        { threshold: 0.2 }
      );
      skillsObserver.observe(skillsSection);
    }

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
      if (skillsSection && skillsObserver) {
        skillsObserver.unobserve(skillsSection);
      }
    };
  }, []);

  // 5. Contact Form Submit handler (EmailJS)
  const handleContactSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_mn5vbsi",
        "template_l78vpas",
        formRef.current,
        { publicKey: "PS7QHaUu3EX65Wcq7" }
      )
      .then(
        () => {
          alert("Message sent successfully! Sachin will get back to you shortly.");
          formRef.current.reset();
          setIsModalOpen(false);
        },
        (error) => {
          console.error("FAILED to send message:", error);
          alert("Failed to send message. Please try again or reach out directly via socials.");
        }
      );
  };

  // Nav scroll helper
  const scrollTo = (id) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  // Skills List Data
  const skillsData = [
    { name: "React / Frontend Dev", level: 90 },
    { name: "Node.js / Backend", level: 85 },
    { name: "Express.js Framework", level: 80 },
    { name: "MongoDB Database", level: 85 },
    { name: "JavaScript (ES6+)", level: 90 },
    { name: "HTML5 / CSS3 / Styling", level: 95 }
  ];

  return (
    <>
      {/* Custom Cursor */}
      <div className="custom-cursor" ref={cursorRef}></div>

      {/* 1. Sticky Navigation */}
      <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
        <div className="container nav-container">
          <a href="#hero" className="logo" onClick={(e) => { e.preventDefault(); scrollTo("hero"); }}>
            SACHIN<span>.</span>
          </a>

          <div className="nav-links">
            <span
              className={`nav-link ${activeSection === "about" ? "active" : ""}`}
              onClick={() => scrollTo("about")}
            >
              About
            </span>
            <span
              className={`nav-link ${activeSection === "work" ? "active" : ""}`}
              onClick={() => scrollTo("work")}
            >
              Work
            </span>
            <span
              className={`nav-link ${activeSection === "skills" ? "active" : ""}`}
              onClick={() => scrollTo("skills")}
            >
              Skills
            </span>
            <span
              className={`nav-link ${activeSection === "contact" ? "active" : ""}`}
              onClick={() => scrollTo("contact")}
            >
              Contact
            </span>
          </div>

          <button
            className={`hamburger ${isMenuOpen ? "open" : ""}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      <div className={`mobile-nav-overlay ${isMenuOpen ? "open" : ""}`}>
        <span className="mobile-nav-link" onClick={() => scrollTo("about")}>
          About
        </span>
        <span className="mobile-nav-link" onClick={() => scrollTo("work")}>
          Work
        </span>
        <span className="mobile-nav-link" onClick={() => scrollTo("skills")}>
          Skills
        </span>
        <span className="mobile-nav-link" onClick={() => scrollTo("contact")}>
          Contact
        </span>
      </div>

      {/* 2. Hero Section */}
      <section id="hero" className="hero">
        <div className="container hero-grid">
          <div className="hero-left reveal">
            <span className="hero-eyebrow">Available for hire ✦</span>
            <h1 className="hero-title">
              Design. Code. Build. <span>Deliver</span>
            </h1>
            <p className="hero-bio">
              I am a passionate MERN Stack Developer building responsive, high-performance web applications that convert complex problems into sleek, intuitive digital solutions.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary" onClick={() => scrollTo("work")}>
                View Work
              </button>
              <a
                href="https://drive.google.com/file/d/1MIBn6gdA98d2Iw9C-JjBn53X9wpR738N/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Download CV
              </a>
            </div>

          </div>

          <div className="hero-right reveal">
            <div className="hero-graphic" style={{ height: "420px", width: "100%", maxWidth: "420px" }}>
              <svg width="100%" height="100%" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <radialGradient id="glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#F5C518" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#F5C518" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="200" cy="200" r="140" fill="url(#glow)" />
                
                <path d="M200 80 L80 200 M80 200 L200 320 M200 320 L320 200 M320 200 L200 80 M200 80 L200 320 M80 200 L320 200" 
                      stroke="#2C2C2C" strokeWidth="1.5" />
                
                <path d="M200 80 L80 200 M80 200 L200 320 M200 320 L320 200 M320 200 L200 80 M200 80 L200 320 M80 200 L320 200" 
                      stroke="#F5C518" strokeWidth="1.5" strokeDasharray="30 170" strokeDashoffset="0">
                  <animate attributeName="stroke-dashoffset" values="200;0" dur="4s" repeatCount="indefinite" />
                </path>

                <g transform="translate(200, 80)">
                  <circle r="32" fill="#1A1A1A" stroke="#2C2C2C" strokeWidth="1" />
                  <circle r="32" fill="none" stroke="#F5C518" strokeWidth="1" strokeDasharray="10 40">
                    <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="10s" repeatCount="indefinite" />
                  </circle>
                  <ellipse rx="15" ry="6" fill="none" stroke="#F5C518" strokeWidth="1.2" transform="rotate(0)" />
                  <ellipse rx="15" ry="6" fill="none" stroke="#F5C518" strokeWidth="1.2" transform="rotate(60)" />
                  <ellipse rx="15" ry="6" fill="none" stroke="#F5C518" strokeWidth="1.2" transform="rotate(120)" />
                  <circle cx="0" cy="0" r="2.5" fill="#F5C518" />
                  <text x="0" y="45" fill="#FFFFFF" fontSize="10" fontWeight="600" textAnchor="middle" letterSpacing="0.05em">REACT</text>
                </g>

                <g transform="translate(80, 200)">
                  <circle r="32" fill="#1A1A1A" stroke="#2C2C2C" strokeWidth="1" />
                  <text x="0" y="6" fill="#F5C518" fontSize="16" fontWeight="800" fontFamily="monospace" textAnchor="middle">ex</text>
                  <text x="0" y="45" fill="#FFFFFF" fontSize="10" fontWeight="600" textAnchor="middle" letterSpacing="0.05em">EXPRESS</text>
                </g>

                <g transform="translate(320, 200)">
                  <circle r="32" fill="#1A1A1A" stroke="#2C2C2C" strokeWidth="1" />
                  <polygon points="0,-14 12,-7 12,7 0,14 -12,7 -12,-7" fill="none" stroke="#F5C518" strokeWidth="1.5" />
                  <circle cx="0" cy="0" r="4" fill="#F5C518" />
                  <text x="0" y="45" fill="#FFFFFF" fontSize="10" fontWeight="600" textAnchor="middle" letterSpacing="0.05em">NODE</text>
                </g>

                <g transform="translate(200, 320)">
                  <circle r="32" fill="#1A1A1A" stroke="#2C2C2C" strokeWidth="1" />
                  <path d="M-10,-10 C-10,-6 10,-6 10,-10 L10,6 C10,10 -10,10 -10,6 Z" fill="none" stroke="#F5C518" strokeWidth="1.5" />
                  <path d="M-10,-2 C-10,2 10,2 10,-2" fill="none" stroke="#F5C518" strokeWidth="1.5" />
                  <path d="M-10,-10 C-10,-14 10,-14 10,-10" fill="none" stroke="#F5C518" strokeWidth="1.5" />
                  <text x="0" y="45" fill="#FFFFFF" fontSize="10" fontWeight="600" textAnchor="middle" letterSpacing="0.05em">MONGO</text>
                </g>

                <g transform="translate(200, 200)">
                  <circle r="22" fill="#0D0D0D" stroke="#2C2C2C" strokeWidth="1" />
                  <text x="0" y="4" fill="#888888" fontSize="8" fontFamily="monospace" fontWeight="700" textAnchor="middle" letterSpacing="0.1em">MERN</text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 3. About Section */}
      <section id="about" className="reveal">
        <div className="container">
          <div className="section-header">
            <span className="section-number">01</span>
            <div className="section-title-wrap">
              <span className="section-eyebrow">01 About</span>
              <h2 className="section-title">Who I Am</h2>
            </div>
          </div>

          <div className="about-grid">
            <div className="about-left">
              <div className="profile-img-container">
                <img src={profileImg} alt="Sachin Kumar" className="profile-img" />
              </div>
            </div>

            <div className="about-right">
              <h3 className="about-heading">Based in Begusarai, Bihar, India</h3>
              <p className="about-text">
                I am a B.Tech (CSE) student at Parul Institute of Technology (expected 2027) and a highly motivated full-stack developer. I transform complex workflows and creative ideas into clean, robust code, ensuring exceptional performance and user experience.
              </p>
              <div className="about-facts">
                <div className="fact-row">
                  <div className="fact-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                      <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/>
                    </svg>
                  </div>
                  <div className="fact-details">
                    <span className="fact-title">Academic Journey</span>
                    <span className="fact-desc">B.Tech (CSE) candidate with strong fundamentals in DS, Algorithms, and OOPs.</span>
                  </div>
                </div>

                <div className="fact-row">
                  <div className="fact-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 2 7 12 12 22 7 12 2"/>
                      <polyline points="2 17 12 22 22 17"/>
                      <polyline points="2 12 12 17 22 12"/>
                    </svg>
                  </div>
                  <div className="fact-details">
                    <span className="fact-title">Full-Stack Specialization</span>
                    <span className="fact-desc">Experienced in developing end-to-end MERN (MongoDB, Express, React, Node) products.</span>
                  </div>
                </div>

                <div className="fact-row">
                  <div className="fact-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                  </div>
                  <div className="fact-details">
                    <span className="fact-title">Modern Code Architecture</span>
                    <span className="fact-desc">Writes clean, modular, maintainable code focusing on SEO, responsiveness, and performance.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Selected Work / Portfolio Section */}
      <section id="work" className="reveal">
        <div className="container">
          <div className="work-header">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="section-number">02</span>
              <div className="section-title-wrap">
                <span className="section-eyebrow">02 Work</span>
                <h2 className="section-title">Selected Projects</h2>
              </div>
            </div>
            <a
              href="https://github.com/SachinKrnic"
              target="_blank"
              rel="noopener noreferrer"
              className="view-all-link"
            >
              View All Github
            </a>
          </div>

          <div className="work-grid">
            {/* Project 1 */}
            <div className="project-card">
              <div className="project-img-wrapper">
                <img src={skillswapImg} alt="SkillSwap" className="project-card-img" />
                <div className="project-overlay">
                  <a href="https://skillswap.living/" target="_blank" rel="noopener noreferrer" className="project-arrow">
                    ➔
                  </a>
                </div>
              </div>
              <div className="project-info">
                <span className="project-tag">Full Stack (MERN)</span>
                <h3 className="project-name">SkillSwap Platform</h3>
                <p className="project-desc">
                  A React-based collaborative sharing ecosystem that lets users trade skills directly without monetary transaction.
                </p>
                <div className="project-links">
                  <a href="https://skillswap.living/" target="_blank" rel="noopener noreferrer" className="project-link-btn">
                    Live Demo ➔
                  </a>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="project-card">
              <div className="project-img-wrapper">
                <img src={evImg} alt="EV Website" className="project-card-img" />
                <div className="project-overlay">
                  <a href="https://github.com/SachinKrnic/ev-website.git" target="_blank" rel="noopener noreferrer" className="project-arrow">
                    ➔
                  </a>
                </div>
              </div>
              <div className="project-info">
                <span className="project-tag">Frontend / React</span>
                <h3 className="project-name">Electric Vehicle Web portal</h3>
                <p className="project-desc">
                  An interactive presentation and detailing web app for next-generation electric vehicles. Responsive layouts and smooth transitions.
                </p>
                <div className="project-links">
                  <a href="https://github.com/SachinKrnic/ev-website.git" target="_blank" rel="noopener noreferrer" className="project-link-btn">
                    GitHub Code ➔
                  </a>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="project-card">
              <div className="project-img-wrapper">
                <img src={studySyncImg} alt="StudySync" className="project-card-img" />
                <div className="project-overlay">
                  <span className="project-arrow">
                    ➔
                  </span>
                </div>
              </div>
              <div className="project-info">
                <span className="project-tag">HTML / CSS / JS</span>
                <h3 className="project-name">StudySync Portal</h3>
                <p className="project-desc">
                  A modern, clean resource sharing workspace tailored for students to centralize lecture notes, tasks, and materials.
                </p>
                <div className="project-links">
                  <span className="project-link-btn" style={{ color: "#888888" }}>
                    Completed Project
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Skills Section */}
      <section id="skills" ref={skillsRef} className="reveal">
        <div className="container">
          <div className="section-header">
            <span className="section-number">03</span>
            <div className="section-title-wrap">
              <span className="section-eyebrow">03 Skills</span>
              <h2 className="section-title">My Tech Stack</h2>
            </div>
          </div>

          <div className="skills-grid">
            <div className="skills-left">
              <p className="skills-intro">
                I focus heavily on building scalable web interfaces with robust backend code. Here are some of the primary libraries and languages I use on a daily basis:
              </p>
              <div className="skill-list-grid">
                <div className="skill-badge">React.js</div>
                <div className="skill-badge">Node.js</div>
                <div className="skill-badge">Express.js</div>
                <div className="skill-badge">MongoDB</div>
                <div className="skill-badge">JavaScript (ES6)</div>
                <div className="skill-badge">HTML5 / CSS3</div>
                <div className="skill-badge">Git & Github</div>
                <div className="skill-badge">REST APIs</div>
              </div>
            </div>

            <div className="skills-right">
              {skillsData.map((skill, idx) => (
                <div className="skill-bar-wrapper" key={idx}>
                  <div className="skill-bar-header">
                    <span className="skill-bar-name">{skill.name}</span>
                  </div>
                  <div className="skill-bar-track">
                    <div
                      className="skill-bar-fill"
                      style={{ width: skillsVisible ? `${skill.level}%` : "0%" }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Testimonials / Services Section */}
      <section id="services" className="reveal">
        <div className="container">
          <div className="section-header">
            <span className="section-number">04</span>
            <div className="section-title-wrap">
              <span className="section-eyebrow">04 Services</span>
              <h2 className="section-title">What I Offer</h2>
            </div>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <span className="testimonial-icon">❖</span>
              <p className="testimonial-quote">
                "Creating ultra-responsive client dashboards and complex landing pages with optimized load speeds, semantic HTML structures, and delightful micro-interactions."
              </p>
              <div className="testimonial-author">
                Frontend Development
                <span className="testimonial-role">React.js & CSS Design</span>
              </div>
            </div>

            <div className="testimonial-card">
              <span className="testimonial-icon">❖</span>
              <p className="testimonial-quote">
                "Designing scalable backend servers, structured RESTful API layers, database models, and maintaining session states for secure full-stack applications."
              </p>
              <div className="testimonial-author">
                Backend Engineering
                <span className="testimonial-role">Node.js & MongoDB</span>
              </div>
            </div>

            <div className="testimonial-card">
              <span className="testimonial-icon">❖</span>
              <p className="testimonial-quote">
                "Turning Figma or Dribbble layouts into standard clean-coded applications, optimizing SEO attributes, meta data, accessibility parameters, and responsive scales."
              </p>
              <div className="testimonial-author">
                UI/UX Translation
                <span className="testimonial-role">Pixel-Perfect Dev</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Contact CTA & social bar */}
      <section id="contact" className="contact-section">
        <div className="contact-band">
          <div className="container reveal">
            <h2 className="contact-title">Let's Work Together</h2>
            <div className="contact-line"></div>
            <p className="contact-sub">
              Have an exciting project idea, looking for a full-stack intern, or simply want to chat about development? Feel free to reach out.
            </p>
            <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
              Get In Touch
            </button>

            <div className="social-links">
              <a href="https://github.com/SachinKrnic" className="social-link" target="_blank" rel="noopener noreferrer">
                <img src={githubIcon} alt="GitHub" />
              </a>
              <a href="https://www.linkedin.com/in/sachinkrnic/" className="social-link" target="_blank" rel="noopener noreferrer">
                <img src={linkedinIcon} alt="LinkedIn" />
              </a>
              <a href="https://leetcode.com/u/sachinkrnic/" className="social-link" target="_blank" rel="noopener noreferrer">
                <img src={leetcodeIcon} alt="LeetCode" />
              </a>
              <a href="https://www.instagram.com/sachinkrnic__01" className="social-link" target="_blank" rel="noopener noreferrer">
                <img src={instagramIcon} alt="Instagram" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Overlay Contact Form Modal */}
      <div className={`contact-modal ${isModalOpen ? "open" : ""}`}>
        <div className="modal-content">
          <button className="modal-close" onClick={() => setIsModalOpen(false)}>
            ✕
          </button>
          <h3 className="modal-title">Get in touch</h3>
          <p className="modal-desc">Send me a message and I'll get back to you within 24 hours.</p>
          <form className="contact-form" ref={formRef} onSubmit={handleContactSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="your_name"
                placeholder="Your Name"
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="your_email"
                placeholder="Your Email"
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                className="form-input"
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* 8. Footer */}
      <footer className="footer">
        <div className="container footer-container">
          <div className="footer-left">
            Sachin Kumar
          </div>
          <div className="footer-right">
            <span className="footer-year">© 2026</span>
            <div className="footer-links">
              <span className="footer-link" onClick={() => scrollTo("hero")} style={{ cursor: "pointer" }}>Home</span>
              <span className="footer-link" onClick={() => scrollTo("about")} style={{ cursor: "pointer" }}>About</span>
              <span className="footer-link" onClick={() => scrollTo("work")} style={{ cursor: "pointer" }}>Work</span>
              <span className="footer-link" onClick={() => scrollTo("contact")} style={{ cursor: "pointer" }}>Contact</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;