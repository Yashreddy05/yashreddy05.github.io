import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaTimes } from 'react-icons/fa';
import { searchIndex } from '../../data/searchIndex';
import { SearchCategory, SearchItem } from '../../types/search';
import './Search.css';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CATEGORIES: SearchCategory[] = ['all', 'project', 'experience', 'skill', 'page'];

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<SearchCategory>('all');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 20);
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    } else {
      setQuery('');
      setActiveCategory('all');
    }
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return searchIndex.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, activeCategory]);

  if (!isOpen) return null;

  const handleSelect = (item: SearchItem) => {
    onClose();
    if (item.external) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
      return;
    }
    if (item.href.startsWith('/#')) {
      navigate('/');
      const id = item.href.slice(2);
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    navigate(item.href);
  };

  return (
    <div
      className="search-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search portfolio"
    >
      <div className="search-modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="search-input-wrapper">
          <FaSearch size={14} className="search-input-icon" />
          <input
            ref={inputRef}
            id="search-modal-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, skills, experience..."
            className="search-input-field"
          />
          <button
            type="button"
            onClick={onClose}
            className="search-clear-btn"
            aria-label="Close search"
          >
            <FaTimes size={13} />
          </button>
        </div>

        <div className="search-category-tabs">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`search-tab-btn ${activeCategory === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="search-results-list">
          {results.length === 0 ? (
            <div className="search-empty">No results found for “{query}”.</div>
          ) : (
            results.map((item) => (
              <div
                key={item.id}
                className="search-result-item"
                onClick={() => handleSelect(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && handleSelect(item)}
              >
                <div>
                  <div className="search-item-title">{item.title}</div>
                  <div className="search-item-desc">{item.description}</div>
                </div>
                <span className="search-item-badge">{item.category}</span>
              </div>
            ))
          )}
        </div>

        <div className="search-modal-footer">
          <span>{results.length} result{results.length === 1 ? '' : 's'}</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
};
