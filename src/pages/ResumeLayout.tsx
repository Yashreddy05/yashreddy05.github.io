import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaDownload, FaExternalLinkAlt } from 'react-icons/fa';
import { SectionTitle } from '../components/common/Common';
import { Footer } from '../components/footer/Footer';
import { profile, education, certifications } from '../data/profile';
import { skillGroups } from '../data/skills';
import './Pages.css';

export const ResumeLayout: React.FC = () => {
  return (
    <div className="home-container">
      <main className="page-container">
        <Link to="/" className="page-back-link">
          <FaArrowLeft size={11} />
          <span>Back to Home</span>
        </Link>

        <div className="resume-header-row">
          <SectionTitle>Resume</SectionTitle>
          <div className="resume-actions">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="elevated-btn"
              id="resume-open-pdf"
            >
              <FaExternalLinkAlt size={11} />
              <span>Open PDF</span>
            </a>
            <a
              href={profile.resumeUrl}
              download="Jakka_Yeshwanth_Reddy_Resume.pdf"
              className="elevated-btn hero-action-primary"
              id="resume-download-pdf"
            >
              <FaDownload size={11} />
              <span>Download</span>
            </a>
          </div>
        </div>

        <div className="resume-pdf-frame-wrap">
          <iframe
            src={profile.resumeUrl}
            title="Jakka Yeshwanth Reddy Resume"
            className="resume-pdf-frame"
          />
        </div>

        <SectionTitle>Education</SectionTitle>
        <div className="resume-info-card">
          {education.map((edu) => (
            <div key={edu.institution} className="resume-info-row">
              <div>
                <div className="resume-info-title">{edu.institution}</div>
                <div className="resume-info-sub">{edu.degree}</div>
              </div>
              <div className="resume-info-meta">
                <div>{edu.period}</div>
                <div>{edu.location}</div>
              </div>
            </div>
          ))}
        </div>

        <SectionTitle>Technical Skills</SectionTitle>
        <div className="resume-skills-grid">
          {skillGroups.map((group) => (
            <div key={group.category} className="resume-skill-group">
              <h3 className="resume-skill-title">{group.category}</h3>
              <div className="project-tech">
                {group.items.map((item) => (
                  <span key={item} className="project-tech-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <SectionTitle>Certifications</SectionTitle>
        <div className="resume-info-card">
          {certifications.map((cert) => (
            <div key={cert.title} className="resume-info-row">
              <div className="resume-info-title">{cert.title}</div>
              <div className="resume-info-meta">{cert.issuer}</div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ResumeLayout;
