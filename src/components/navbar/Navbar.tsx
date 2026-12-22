import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaSearch, FaStar } from 'react-icons/fa';
import { Tooltip } from '../common/Common';
import { profile } from '../../data/profile';
import './Navbar.css';

interface NavbarProps {
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch }) => {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <nav className="navbar-links" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            id="nav-home"
            className={({ isActive }) =>
              `navbar-link ${isActive ? 'navbar-link-active' : ''}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/projects"
            id="nav-projects"
            className={({ isActive }) =>
              `navbar-link ${isActive ? 'navbar-link-active' : ''}`
            }
          >
            Projects
          </NavLink>
          <NavLink
            to="/resume"
            id="nav-resume"
            className={({ isActive }) =>
              `navbar-link ${isActive ? 'navbar-link-active' : ''}`
            }
          >
            Resume
          </NavLink>
        </nav>

        <div className="navbar-right-actions">
          <Tooltip text="Search portfolio (Ctrl+K)" position="bottom">
            <button
              type="button"
              id="nav-search-btn"
              className="navbar-search-btn"
              onClick={onOpenSearch}
              aria-label="Search portfolio"
            >
              <FaSearch size={11} />
              <span className="navbar-search-label">Search</span>
              <span className="navbar-kbd">⌘K</span>
            </button>
          </Tooltip>

          <Tooltip text="View GitHub profile" position="bottom">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              id="nav-github-star"
              className="navbar-star"
              aria-label="GitHub profile"
            >
              <FaStar size={12} />
              <span>GitHub</span>
            </a>
          </Tooltip>
        </div>
      </div>
    </header>
  );
};
