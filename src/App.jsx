
import { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const skills = [
    { name: "HTML", icon: "🌐", category: "Frontend" },
    { name: "CSS", icon: "🎨", category: "Frontend" },
    { name: "JavaScript", icon: "⚡", category: "Programming" },
    { name: "React JS", icon: "⚛️", category: "Frontend" },
    { name: "Java", icon: "☕", category: "Programming" },
    { name: "Python", icon: "🐍", category: "Programming" },
    { name: "MySQL", icon: "🗄️", category: "Database" },
    { name: "Git & GitHub", icon: "💻", category: "Tools" },
    { name: "VS Code", icon: "🛠️", category: "Tools" },
    { name: "Figma", icon: "✏️", category: "Design" },
  ];

  const projects = [
    {
      number: "01",
      icon: "💃",
      name: "DANZORA",
      description:
        "A Dance School Management website designed to provide information about dance classes, appointments, student registration and dance programs.",
      technologies: "React JS · HTML · CSS",
      type: "Web Development",
    },
    {
      number: "02",
      icon: "📸",
      name: "AI-Powered Photo Organizer",
      description:
        "An intelligent photo organization project that uses image recognition to identify and organize pictures into meaningful categories.",
      technologies: "Python · AI · Machine Learning · CLIP",
      type: "Artificial Intelligence",
    },
    {
      number: "03",
      icon: "📁",
      name: "Duplicate File Detection",
      description:
        "A framework designed to identify duplicate files, analyze storage usage and help optimize local file storage.",
      technologies: "Java · SHA-256 · File Management",
      type: "Software Development",
    },
  ];

  const certifications = [
    {
      number: "01",
      name: "Add Your Certification",
      organization: "Certification Provider",
      year: "2025",
    },
    {
      number: "02",
      name: "Add Your Certification",
      organization: "Certification Provider",
      year: "2025",
    },
    {
      number: "03",
      name: "Add Your Certification",
      organization: "Certification Provider",
      year: "2024",
    },
  ];

  const hobbies = [
    { icon: "📚", name: "Reading Books" },
    { icon: "🧩", name: "Solving Puzzles" },
    { icon: "💡", name: "Creative Thinking" },
    { icon: "🎨", name: "Creative Designing" },
  ];

  const navLinks = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Contact",
  ];

  return (
    <div className="portfolio">

      {/* NAVIGATION */}

      <header className="header">
        <nav className="navbar container">

          <a href="#home" className="logo">
            GOPIKA<span>.</span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <ul className={menuOpen ? "nav-links active" : "nav-links"}>
            {navLinks.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

        </nav>
      </header>

      {/* HOME SECTION */}

      <section id="home" className="hero">
        <div className="hero-bg-circle circle-one"></div>
        <div className="hero-bg-circle circle-two"></div>

        <div className="container hero-content">

          <div className="hero-text">

            <p className="welcome-text">
              HELLO, WELCOME TO MY PORTFOLIO
            </p>

            <h1>
              I'm <span>Gopika</span>
            </h1>

            <h2>
              B.Tech IT Student | Aspiring Software Developer
            </h2>

            <p className="hero-description">
              Passionate about technology, programming and creating
              meaningful digital experiences. I love learning new
              technologies and turning creative ideas into reality.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn primary-btn">
                Explore My Work ↗
              </a>

              <a href="#contact" className="btn secondary-btn">
                Contact Me
              </a>
            </div>

            <div className="social-links">
              <a href="https://github.com/" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </div>

          </div>

          <div className="hero-visual">

            <div className="profile-card">
              <div className="profile-circle">
                <span>G</span>
              </div>

              <h3>Gopika</h3>
              <p>IT Student</p>

              <div className="profile-line"></div>

              <div className="profile-details">
                <span>💻 Technology Enthusiast</span>
                <span>✨ Creative Learner</span>
                <span>🚀 Future Developer</span>
              </div>
            </div>

            
          </div>

        </div>

        <a href="#about" className="scroll-down">
          SCROLL TO EXPLORE ↓
        </a>
      </section>

      {/* ABOUT SECTION */}

      <section id="about" className="section about-section">
        <div className="container">

          <div className="section-heading">
            <p className="section-label">GET TO KNOW ME</p>
            <h2>About <span>Me</span></h2>
            <p>A little introduction about myself and my journey.</p>
          </div>

          <div className="about-grid">

            <div className="about-text">
              <h3>Hello! I'm Gopika 👋</h3>

              <p>
                I am pursuing B.Tech in Information Technology at
                Alliance University. I am interested in software
                development, programming and frontend development.
              </p>

              <p>
                I enjoy exploring new technologies, solving problems
                and developing creative applications. I believe in
                continuous learning and improving my technical skills.
              </p>

              <p>
                My goal is to become a skilled software developer
                and create useful digital solutions.
              </p>

              <a href="#contact" className="btn primary-btn">
                Let's Connect ↗
              </a>
            </div>

            <div className="education-card">

              <h3>🎓 Education</h3>

              <div className="education-item">
                <span className="education-dot"></span>
                <div>
                  <h4>B.Tech – Information Technology</h4>
                  <p>Alliance University</p>
                  <span>2023 – 2027</span>
                </div>
              </div>

              <div className="education-item">
                <span className="education-dot"></span>
                <div>
                  <h4>Higher Secondary Education</h4>
                  <p>Add your school name</p>
                  <span>Year of Completion</span>
                </div>
              </div>

              <div className="education-item">
                <span className="education-dot"></span>
                <div>
                  <h4>Secondary Education</h4>
                  <p>Add your school name</p>
                  <span>Year of Completion</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}

      <section id="skills" className="section skills-section">
        <div className="container">

          <div className="section-heading">
            <p className="section-label">WHAT I CAN DO</p>
            <h2>My Technical <span>Skills</span></h2>
            <p>Technologies and tools I explore and work with.</p>
          </div>

          <div className="skills-grid">

            {skills.map((skill, index) => (
              <div
                className="skill-card"
                key={skill.name}
                style={{ "--delay": `${index * 0.08}s` }}
              >
                <div className="skill-icon">{skill.icon}</div>
                <h3>{skill.name}</h3>
                <p>{skill.category}</p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* PROJECTS SECTION */}

      <section id="projects" className="section projects-section">
        <div className="container">

          <div className="section-heading">
            <p className="section-label">WHAT I'VE WORKED ON</p>
            <h2>My <span>Projects</span></h2>
            <p>Some projects that represent my learning journey.</p>
          </div>

          <div className="projects-grid">

            {projects.map((project) => (
              <div className="project-card" key={project.number}>

                <div className="project-top">
                  <span className="project-number">
                    {project.number}
                  </span>

                  <span className="project-icon">
                    {project.icon}
                  </span>
                </div>

                <p className="project-type">{project.type}</p>

                <h3>{project.name}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="technology-tags">
                  {project.technologies.split(" · ").map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* HOBBIES SECTION */}

      <section className="section hobbies-section">
        <div className="container">

          <div className="section-heading">
            <p className="section-label">OUTSIDE TECHNOLOGY</p>
            <h2>My <span>Interests</span></h2>
            <p>Things I enjoy exploring in my free time.</p>
          </div>

          <div className="hobbies-grid">

            {hobbies.map((hobby) => (
              <div className="hobby-card" key={hobby.name}>
                <span>{hobby.icon}</span>
                <h3>{hobby.name}</h3>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}

      <section id="contact" className="section contact-section">
        <div className="container">

          <div className="section-heading">
            <p className="section-label">LET'S CONNECT</p>
            <h2>Get In <span>Touch</span></h2>
            <p>
              Have an opportunity or want to connect?
              Feel free to reach out. I'd love to hear from you!
            </p>
          </div>

          <div className="contact-grid">

           
<a
  href="mailto:rgopika.anu@gmail.com"
  className="contact-card"
>
  <span className="contact-icon">✉️</span>
  <div>
    <h3>Email</h3>
    <p>rgopika.anu@gmail.com</p>
  </div>
  <span className="contact-arrow">↗</span>
</a>


            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="contact-card"
            >
              <span className="contact-icon">💼</span>
              <div>
                <h3>LinkedIn</h3>
                <p>Connect with me</p>
              </div>
              <span className="contact-arrow">↗</span>
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="contact-card"
            >
              <span className="contact-icon">💻</span>
              <div>
                <h3>GitHub</h3>
                <p>Explore my projects</p>
              </div>
              <span className="contact-arrow">↗</span>
            </a>

          </div>

          <div className="contact-message">
            <h3>Let's create something amazing together!</h3>
            <a
              href="mailto:YOUR_EMAIL@gmail.com"
              className="btn primary-btn"
            >
              Send Me an Email ↗
            </a>
          </div>

        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <div className="container footer-content">

          <a href="#home" className="logo">
            GOPIKA<span>.</span>
          </a>

          <p>
            Designed and developed with ❤️ using React
          </p>

          <p>
            © 2026 Gopika. All Rights Reserved.
          </p>

        </div>
      </footer>

    </div>
  );
}

export default App;
