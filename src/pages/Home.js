import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import profilePic from '../assets/profile.jpg';

export default function Home() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const skills = ['React.js', 'JavaScript', 'HTML & CSS', 'Python', 'Java', 'MySQL', 'Git & GitHub', 'Node.js'];

  return (
    <div className={`home-page ${visible ? 'visible' : ''}`}>

      <section className="hero section" aria-label="Introduction">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <p className="hero-greeting">Hello, I'm</p>
              <h1 className="hero-name">Numaya<br />Kodiweera</h1>
              <p className="hero-role">
                <span className="role-tag">IT Undergraduate</span>

              </p>
              <p className="hero-bio">

Passionate Web Developer & Graphic Designer with keen interest in developing innovative and user-friendly web solutions and creative designs.
I love working with creativity and technology together.

              </p>
              <div className="hero-actions">
                <Link to="/projects" className="btn btn-primary">
                  View My Work
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
                <Link to="/contact" className="btn btn-outline">Get In Touch</Link>
              </div>
              <div className="hero-meta">
                <span></span>
              </div>
            </div>

            <div className="hero-avatar">
  <div className="avatar-ring">
    <div className="avatar-inner">
      <img src={profilePic} alt="Numaya Kodiweera" className="avatar-photo" />
    </div>
  </div>
  
</div>
          </div>
        </div>
      </section>

      <section className="skills-strip" aria-label="Skills overview">
        <div className="container">
          <p className="skills-label">Technologies I work with</p>
          <div className="skills-grid">
            {skills.map((skill) => (
              <span key={skill} className="skill-chip">{skill}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="quick-links section" aria-label="Quick navigation">
        <div className="container">
          <div className="ql-grid">
            <Link to="/about" className="ql-card">
              <div className="ql-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
              <h3>About Me</h3>
              <p>Education, skills & career goals</p>
            </Link>
            <Link to="/projects" className="ql-card">
              <div className="ql-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <path d="M9 9h6M9 13h6M9 17h4"/>
                </svg>
              </div>
              <h3>Projects</h3>
              <p>What I've built so far</p>
            </Link>
            <Link to="/contact" className="ql-card">
              <div className="ql-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <h3>Contact</h3>
              <p>Let's work together</p>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
