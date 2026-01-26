import React from 'react';

interface LoaderProps {
  size?: string;
  speed?: string;
  color?: string;
  className?: string;
}

export const Loader: React.FC<LoaderProps> = ({ 
  size = '40px', 
  speed = '1.2s', 
  color = '#ffffff',
  className = '' 
}) => {
  return (
    <div 
      className={`newtons-cradle ${className}`} 
      style={{ 
        '--uib-size': size,
        '--uib-speed': speed,
        '--uib-color': color
      } as React.CSSProperties}
    >
      <div className="newtons-cradle__dot"></div>
      <div className="newtons-cradle__dot"></div>
      <div className="newtons-cradle__dot"></div>
      <div className="newtons-cradle__dot"></div>
    </div>
  );
};