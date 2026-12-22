import React from 'react';
import { FaGithub, FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { SectionTitle } from '../components/common/Common';
import { Footer } from '../components/footer/Footer';
import { projects } from '../data/projects';
import { profile } from '../data/profile';
import './Pages.css';

export const ProjectsLayout: React.FC = () => {
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div className="home-container">
      <main className="page-container">
        <Link to="/" className="page-back-link">
          <FaArrowLeft size={11} />
          <span>Back to Home</span>
        </Link>

        <SectionTitle>Projects</SectionTitle>
        <p className="page-subtitle">
          End-to-end Generative AI, RAG, and NL2SQL systems built from architecture to deployment.
        </p>

        <div className="projects-detail-list">
          {projects.map((project) => (
            <article
              key={project.id}
              className="project-detail-card"
              onMouseMove={handleMouseMove}
            >
              <div className="project-detail-banner">
                <img src={project.banner} alt={project.title} />
                <span className="project-badge">{project.badge}</span>
              </div>

              <div className="project-detail-body">
                <div className="project-header-row">
                  <h2 className="project-detail-title">{project.title}</h2>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="elevated-btn"
                  >
                    <FaGithub size={13} />
                    <span>View on GitHub</span>
                  </a>
                </div>

                <p className="project-detail-desc">{project.shortDesc}</p>

                <ul className="project-detail-highlights">
                  {project.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>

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
        </div>

        <div className="more-on-github">
          <span>Explore more repositories on GitHub →</span>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="elevated-btn"
          >
            <FaGithub size={13} />
            <span>github.com/Yashreddy05</span>
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProjectsLayout;
