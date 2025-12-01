import { useState } from 'react'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('about')

  const projects = [
    {
      title: 'Project One',
      description: 'A full-stack web application built with React and Node.js',
      tech: ['React', 'Node.js', 'MongoDB'],
      link: '#'
    },
    {
      title: 'Project Two',
      description: 'Mobile-responsive e-commerce platform',
      tech: ['React', 'TypeScript', 'Tailwind'],
      link: '#'
    },
    {
      title: 'Project Three',
      description: 'Real-time chat application with WebSocket',
      tech: ['React', 'Socket.io', 'Express'],
      link: '#'
    }
  ]

  const skills = {
    'Frontend': ['React', 'JavaScript', 'HTML/CSS', 'TypeScript'],
    'Backend': ['Node.js', 'Express', 'MongoDB', 'PostgreSQL'],
    'Tools': ['Git', 'VS Code', 'Vite', 'npm']
  }

  return (
    <div className="portfolio">
      <nav className="navbar">
        <h2 className="logo">My Portfolio</h2>
        <ul className="nav-links">
          <li><a href="#about" onClick={() => setActiveSection('about')}>About</a></li>
          <li><a href="#projects" onClick={() => setActiveSection('projects')}>Projects</a></li>
          <li><a href="#skills" onClick={() => setActiveSection('skills')}>Skills</a></li>
          <li><a href="#contact" onClick={() => setActiveSection('contact')}>Contact</a></li>
        </ul>
      </nav>

      <section id="about" className="section hero">
        <div className="hero-content">
          <h1>Hi, I'm <span className="highlight">Your Name</span></h1>
          <p className="subtitle">Full Stack Developer</p>
          <p className="description">
            I build modern web applications with clean code and great user experiences.
            Passionate about creating solutions that make a difference.
          </p>
          <button className="cta-button">View My Work</button>
        </div>
      </section>

      <section id="projects" className="section">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-stack">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
              <a href={project.link} className="project-link">View Project →</a>
            </div>
          ))}
        </div>
      </section>

      <section id="skills" className="section">
        <h2 className="section-title">Skills</h2>
        <div className="skills-container">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="skill-category">
              <h3>{category}</h3>
              <ul>
                {items.map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-content">
          <p>I'm always open to new opportunities and collaborations.</p>
          <div className="contact-links">
            <a href="mailto:your.email@example.com" className="contact-button">Email Me</a>
            <a href="https://github.com/yourusername" className="contact-button">GitHub</a>
            <a href="https://linkedin.com/in/yourusername" className="contact-button">LinkedIn</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2024 Your Name. Built with React.</p>
      </footer>
    </div>
  )
}

export default App
