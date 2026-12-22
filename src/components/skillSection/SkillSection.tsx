import React from 'react';
import { SectionTitle } from '../common/Common';
import { skillMarqueeRow1, skillMarqueeRow2 } from '../../data/skills';
import './SkillSection.css';

export const SkillSection: React.FC = () => {
  const row1 = [...skillMarqueeRow1, ...skillMarqueeRow1];
  const row2 = [...skillMarqueeRow2, ...skillMarqueeRow2];

  return (
    <section className="skill-section" id="skills">
      <SectionTitle>Skills &amp; Stack</SectionTitle>

      <div className="marquee-wrapper" aria-label="Technical skills">
        <div className="marquee-row">
          <div className="marquee-track track-left">
            {row1.map((skill, idx) => (
              <span key={`r1-${idx}`} className="skill-chip">
                <span className="skill-chip-dot" />
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="marquee-row">
          <div className="marquee-track track-right">
            {row2.map((skill, idx) => (
              <span key={`r2-${idx}`} className="skill-chip">
                <span className="skill-chip-dot" />
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
