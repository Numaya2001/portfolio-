import React, { useState } from 'react';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'Digital Attendance System Using Face Recognition',
    description: 'A digital attendance management system that uses face recognition to automatically mark attendance, removing the need for manual sign-in sheets. Built with a focus on accuracy, speed, and a simple interface for administrators.',
    technologies: ['HTML', 'CSS', 'MySQL'],
    github: 'https://github.com/Nuwanthi608/Digital-Attending-System-Using-Face-Recognition.git',
    demo: '',
    category: 'Web App',
    highlights: ['Face recognition', 'Automated attendance', 'MySQL database', 'Admin interface'],
  },
  {
    id: 2,
    title: 'Library Management System',
    description: 'A library management system that handles book cataloguing, member registration, and borrowing/return tracking. Aims to simplify day-to-day library operations through a digital interface.',
    technologies: ['HTML', 'CSS', 'MySQL'],
    github: 'https://github.com/Numaya2001/library-management-system.git',
    demo: '',
    category: 'Web App',
    highlights: ['Book cataloguing', 'Member management', 'Borrow & return tracking', 'MySQL database'],
  },
  {
    id: 3,
    title: 'Community-Based Ocean & Coastal Cleanup Management System',
    description: 'An ongoing group project that connects communities with coastal cleanup initiatives. The system manages cleanup events, volunteer participation, and reporting to support environmental conservation efforts.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    github: 'https://github.com/Nilanga7/Project.git',
    demo: '',
    category: 'Group Project',
    highlights: ['Volunteer management', 'Event scheduling', 'Community-driven', 'In progress'],
  },
  {
    id: 4,
    title: 'Shipment and Logistics Management Module – Supply Chain Management System',
    description: 'A module within a larger supply chain management system, focused on managing shipments and logistics — tracking deliveries, schedules, and logistics operations within the supply chain.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    github: '',
    demo: '',
    category: 'Group Project',
    highlights: ['Shipment tracking', 'Logistics management', 'Supply chain module', 'In progress'],
  },
  {
    id: 5,
    title: 'Personal Portfolio Website',
    description: 'This portfolio website itself — built with React.js and React Router for smooth navigation between sections. Designed with HCI principles in mind: accessibility, clear visual hierarchy, and consistent feedback.',
    technologies: ['React.js', 'React Router', 'CSS3', 'JavaScript'],
    github: 'https://github.com/Numaya2001',
    demo: '',
    category: 'Portfolio',
    highlights: ['React Router', 'Responsive design', 'HCI principles', 'Accessibility'],
  },
];

const categories = ['All', 'Web App', 'Group Project', 'Portfolio'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <div className="projects-page">
      <div className="container">
        <section className="section" aria-labelledby="projects-heading">
          <p className="section-label">What I've built</p>
          <h1 className="section-title" id="projects-heading">Projects</h1>
          <p className="section-subtitle">
            A selection of projects I've worked on — from coursework to personal builds.
            Each one taught me something new.
          </p>

          <div className="filter-row" role="group" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
                aria-pressed={activeFilter === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          <p className="results-count" aria-live="polite">
            Showing {filtered.length} project{filtered.length !== 1 ? 's' : ''}
          </p>

          <div className="projects-grid">
            {filtered.map((project) => (
              <article key={project.id} className="project-card">
                <div className="project-header">
                  <span className="project-category">{project.category}</span>
                  <div className="project-links">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-btn"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                        </svg>
                        GitHub
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-btn"
                        aria-label={`View live demo of ${project.title}`}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                          <polyline points="15 3 21 3 21 9"/>
                          <line x1="10" y1="14" x2="21" y2="3"/>
                        </svg>
                        Demo
                      </a>
                    )}
                    {!project.github && !project.demo && (
                      <span className="project-link-btn project-link-disabled">
                        Coming soon
                      </span>
                    )}
                  </div>
                </div>

                <h2 className="project-title">{project.title}</h2>
                <p className="project-desc">{project.description}</p>

                <div className="project-highlights">
                  {project.highlights.map((h) => (
                    <span key={h} className="highlight-chip">{h}</span>
                  ))}
                </div>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-badge">{tech}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
