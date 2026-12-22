import React from 'react';

interface SectionTitleProps {
  children: React.ReactNode;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ children }) => (
  <div className="card-title-wrapper">
    <h2 className="card-title">
      <span className="corner top left" />
      <span className="corner top right" />
      <span className="corner bottom left" />
      <span className="corner bottom right" />
      {children}
    </h2>
  </div>
);

interface TooltipProps {
  text: string;
  position?: 'top' | 'bottom' | 'right';
  children: React.ReactNode;
}

export const Tooltip: React.FC<TooltipProps> = ({
  text,
  position = 'top',
  children,
}) => (
  <span className="tooltip-wrapper">
    {children}
    <span className={`tooltip-bubble tooltip-${position}`} role="tooltip">
      {text}
    </span>
  </span>
);
