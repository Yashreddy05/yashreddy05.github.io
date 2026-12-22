import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaArrowRight } from 'react-icons/fa';
import { SectionTitle } from '../common/Common';
import { projects } from '../../data/projects';
import './Projects.css';

export const Projects: React.FC = () => {
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="project-section" id="projects">
      <SectionTitle>Featured Projects</SectionTitle>

      {projects.map((project) => (
        <article
          key={project.id}
          className="project-card"
          onMouseMove={handleMouseMove}
        >
          <div className="project-banner">
            <img src={project.banner} alt={project.title} loading="lazy" />
            <span className="project-badge">{project.badge}</span>
          </div>

          <div className="project-details">
            <div className="project-header-row">
              <h3 className="project-name">{project.title}</h3>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-github-link"
                id={`proj-link-${project.id}`}
              >
                <FaGithub size={13} />
                <span>Code</span>
              </a>
            </div>

            <p className="project-desc">{project.shortDesc}</p>

            <div className="project-tech">
              {project.tech.map((t) => (
                <span key={t} className="project-tech-pill">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </article>
      ))}

      <div className="view-all-row">
        <Link to="/projects" className="view-all-btn" id="view-all-projects-btn">
          <span>View project details</span>
          <FaArrowRight size={12} className="arrow-icon" />
        </Link>
      </div>
    </section>
  );
};
