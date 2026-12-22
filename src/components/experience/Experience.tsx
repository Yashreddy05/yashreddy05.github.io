import React, { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { SectionTitle } from '../common/Common';
import { experiences } from '../../data/profile';
import './Experience.css';

export const Experience: React.FC = () => {
  const [expandedIds, setExpandedIds] = useState<string[]>([experiences[0].id]);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="experience-section" id="experience">
      <SectionTitle>Experience</SectionTitle>

      <div className="exp-timeline-container">
        <div className="exp-timeline-line" />

        {experiences.map((exp) => {
          const isExpanded = expandedIds.includes(exp.id);
          return (
            <div key={exp.id} className="exp-timeline-item">
              <span className={`exp-timeline-dot ${exp.status}`} />
              <div className="exp-card">
                <button
                  type="button"
                  className="exp-header"
                  onClick={() => toggleItem(exp.id)}
                  aria-expanded={isExpanded}
                  id={`exp-toggle-${exp.id}`}
                >
                  <div className="exp-header-left">
                    <div className="exp-logo">
                      <img src={exp.logo} alt={exp.company} className="exp-logo-img" />
                    </div>
                    <div className="exp-info">
                      <div className="exp-company-row">
                        <span className="exp-company-name">{exp.company}</span>
                        <span className={`exp-status-badge ${exp.status}`}>
                          {exp.status === 'active' ? 'Current' : 'Past'}
                        </span>
                      </div>
                      <span className="exp-role-text">{exp.role}</span>
                    </div>
                  </div>

                  <div className="exp-header-right">
                    <div className="exp-meta">
                      <span>{exp.period}</span>
                      <span className="exp-location">{exp.location}</span>
                    </div>
                    <FiChevronDown
                      size={16}
                      className={`exp-chevron ${isExpanded ? 'open' : ''}`}
                    />
                  </div>
                </button>

                <div className={`exp-details ${isExpanded ? 'expanded' : ''}`}>
                  <div className="exp-bullets-wrap">
                    <ul className="exp-bullets">
                      {exp.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
