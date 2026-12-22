import React from 'react';
import { profile } from '../../data/profile';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <p className="footer-quote">
        “Owning problems from architecture to deployment — not just prompting.”
      </p>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React · TypeScript · Vite</span>
      </div>
    </footer>
  );
};
