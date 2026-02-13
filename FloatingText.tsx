import React from 'react';
import { FloatingText as FloatingTextType } from '../types';

interface Props {
  items: FloatingTextType[];
}

export const FloatingTextOverlay: React.FC<Props> = ({ items }) => {
  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      {items.map((item) => (
        <div
          key={item.id}
          className="absolute float-animation font-black text-2xl"
          style={{ 
            left: item.x, 
            top: item.y, 
            color: item.color,
            textShadow: '0 2px 4px rgba(0,0,0,0.5)'
          }}
        >
          {item.text}
        </div>
      ))}
    </div>
  );
};