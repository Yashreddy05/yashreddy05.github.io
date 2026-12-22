import React, { useState } from 'react';
import { FaEnvelope, FaGithub, FaLinkedin, FaCheck, FaCopy } from 'react-icons/fa';
import { SectionTitle } from '../common/Common';
import { profile } from '../../data/profile';
import './ContactMe.css';

export const ContactMeSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="contact-me-section" id="contact">
      <SectionTitle>Get in Touch</SectionTitle>

      <div className="contact-me-card">
        <h3 className="contact-me-title">Let’s build something intelligent.</h3>
        <p className="contact-me-description">
          Open to GenAI, Agentic AI, and Data Science roles. Feel free to reach out for
          collaborations, internships, or engineering conversations.
        </p>

        <div className="contact-links">
          <a href={`mailto:${profile.email}`} className="elevated-btn" id="contact-email">
            <FaEnvelope size={13} />
            <span>{profile.email}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="elevated-btn"
            id="contact-copy-email"
          >
            {copied ? <FaCheck size={12} color="#4ade80" /> : <FaCopy size={12} />}
            <span>{copied ? 'Copied!' : 'Copy Email'}</span>
          </button>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="elevated-btn"
            id="contact-linkedin"
          >
            <FaLinkedin size={13} />
            <span>LinkedIn</span>
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="elevated-btn"
            id="contact-github"
          >
            <FaGithub size={13} />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
};
