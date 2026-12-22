import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaEnvelope, FaFileAlt } from 'react-icons/fa';
import { LuMapPin, LuClock } from 'react-icons/lu';
import { profile } from '../../data/profile';
import './HeroSection.css';

const LocalClock: React.FC<{ timezone: string }> = ({ timezone }) => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      setTime(
        new Date().toLocaleTimeString('en-US', {
          timeZone: timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [timezone]);

  return (
    <span className="hero-meta-item">
      <LuClock size={13} />
      <span>{time} IST</span>
    </span>
  );
};

export const HeroSection: React.FC = () => {
  return (
    <section className="hero-section-outer" id="about">
      <div className="hero-profile">
        <div className="hero-avatar-wrapper">
          <img
            src={profile.avatar}
            alt={profile.name}
            className="hero-avatar-img"
          />
        </div>

        <div className="hero-profile-info">
          <div className="hero-name-row">
            <h1 className="hero-name">{profile.name}</h1>
            <span className="hero-status-pill">
              <span className="hero-status-dot" />
              Open to roles
            </span>
          </div>

          <div className="hero-role">{profile.role}</div>

          <div className="hero-meta-row">
            <span className="hero-meta-item">
              <LuMapPin size={13} />
              {profile.location}
            </span>
            <span className="hero-meta-dot">•</span>
            <LocalClock timezone={profile.timezone} />
          </div>
        </div>
      </div>

      <div className="hero-bio-section">
        <ul className="hero-bio-list">
          {profile.bioBullets.map((item, idx) => (
            <li key={idx} className="hero-bio-item">
              <span className="hero-bio-marker" />
              <span>
                {item.prefix}
                <span className="bio-highlight">{item.highlight}</span>
                {item.suffix}
              </span>
            </li>
          ))}
        </ul>

        <div className="hero-actions">
          <a
            href={`mailto:${profile.email}`}
            id="hero-email-btn"
            className="elevated-btn hero-action-primary"
          >
            <FaEnvelope size={13} />
            <span>Email Me</span>
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            id="hero-github-btn"
            className="elevated-btn"
          >
            <FaGithub size={14} />
            <span>GitHub</span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            id="hero-linkedin-btn"
            className="elevated-btn"
          >
            <FaLinkedin size={14} />
            <span>LinkedIn</span>
          </a>
          <Link
            to="/resume"
            id="hero-resume-btn"
            className="elevated-btn"
          >
            <FaFileAlt size={12} />
            <span>Resume</span>
          </Link>
        </div>

        <div className="hero-divider" />
      </div>
    </section>
  );
};
