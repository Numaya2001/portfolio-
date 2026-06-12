import React from 'react';
import './About.css';

export default function About() {
  const education = [
    {
      degree: 'National Diploma in Technology',
      field: 'Information Technology',
      institution: 'Institute of Technology, University of Moratuwa',
      year: '2023 – Present',
      semester: 'Semester III',
    },
    {
      degree: 'Advanced Level',
      field: 'Physical Science Stream',
      institution: 'Secondary School',
      year: '2021',
    },
  ];

  const skills = {
    'Frontend': ['React.js', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    'Backend': ['Node.js', 'Python', 'Java'],
    'Database': ['MySQL', 'SQLite'],
    'Tools': ['Git', 'GitHub', 'VS Code', 'Figma'],
  };

  return (
    <div className="about-page">
      <div className="container">
        <section className="section" aria-labelledby="about-heading">
          
          <h1 className="section-title" id="about-heading">About Me</h1>
          <p className="section-subtitle">
   
          </p>

          <div className="about-grid">
            <div className="about-bio">
              <p>
                I'm <strong>Numaya Kodiweera.</strong>
                Information Technology undergraduate at the Institute of Technology, University of Moratuwa.
              </p>
              <p>
                As a web developer and graphic designer, 
                I bring ideas to life by combining technical logic with creative design. 
                Whether it is coding a responsive website or designing striking visual assets. I focus on delivering
                high-quality, impactful work. Explore my projects below, and let's connect.
              </p>
             
            </div>

            <div className="about-stats">
              <div className="stat-card">
                <span className="stat-number">3</span>
                <span className="stat-label">Semesters Completed</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">5+</span>
                <span className="stat-label">Projects Built</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">10+</span>
                <span className="stat-label">Technologies Learned</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="education-heading">
          <p className="section-label">Academic background</p>
          <h2 className="section-title" id="education-heading">Education</h2>
          <div className="timeline">
            {education.map((edu, i) => (
              <div key={i} className="timeline-item">
                <div className="timeline-dot" aria-hidden="true"></div>
                <div className="timeline-content">
                  <p className="timeline-year">{edu.year}</p>
                  <h3 className="timeline-degree">{edu.degree}</h3>
                  <p className="timeline-field">{edu.field}</p>
                  <p className="timeline-institution">{edu.institution}</p>
                  {edu.semester && (
                    <span className="timeline-badge">{edu.semester}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="skills-heading">
          <p className="section-label">What I know</p>
          <h2 className="section-title" id="skills-heading">Technical Skills</h2>
          <div className="skills-categories">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="skill-category">
                <h3 className="skill-cat-title">{category}</h3>
                <div className="skill-tags">
                  {items.map((skill) => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section aspirations-section" aria-labelledby="goals-heading">
          <p className="section-label">Looking ahead</p>
          <h2 className="section-title" id="goals-heading">Career Aspirations</h2>
          <div className="aspirations-grid">
            <div className="aspiration-card">
              <div className="asp-icon" aria-hidden="true">🎯</div>
              <h3>Short Term</h3>
              <p>Secure a software engineering internship where I can apply my React and web development skills to real production systems.</p>
            </div>
            <div className="aspiration-card">
              <div className="asp-icon" aria-hidden="true">🚀</div>
              <h3>Medium Term</h3>
              <p>Grow into a full-stack developer role, expanding my expertise in backend systems, cloud platforms, and DevOps practices.</p>
            </div>
            <div className="aspiration-card">
              <div className="asp-icon" aria-hidden="true">💡</div>
              <h3>Long Term</h3>
              <p>Lead engineering teams and contribute to products that make a meaningful impact on people's daily lives.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
