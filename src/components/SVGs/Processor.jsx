import React from 'react';
export const Processor = ({ size = 96, color = '#000000', ...props }) => (
  <svg viewBox="0 0 96 96" width={size} height={size} fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect x="13" y="13" width="70" height="70" rx="6" ry="6" stroke={color} strokeWidth="4" strokeMiterlimit="10" />
    <rect x="28.45" y="28.45" width="39.09" height="39.09" rx="3" ry="3" stroke={color} strokeWidth="3" strokeMiterlimit="10" />
    <g stroke={color} strokeWidth="4" strokeMiterlimit="10" strokeLinecap="round">
      <line x1="72.22" y1="83" x2="72.22" y2="90" /><line x1="56.08" y1="83" x2="56.08" y2="90" /><line x1="39.92" y1="83" x2="39.92" y2="90" /><line x1="23.77" y1="83" x2="23.77" y2="90" />
      <line x1="13" y1="72.61" x2="6" y2="72.61" /><line x1="13" y1="56.2" x2="6" y2="56.2" /><line x1="13" y1="39.8" x2="6" y2="39.8" /><line x1="13" y1="23.39" x2="6" y2="23.39" />
      <line x1="90" y1="72.61" x2="83" y2="72.61" /><line x1="90" y1="56.2" x2="83" y2="56.2" /><line x1="90" y1="39.8" x2="83" y2="39.8" /><line x1="90" y1="23.39" x2="83" y2="23.39" />
      <line x1="72.22" y1="6" x2="72.22" y2="13" /><line x1="56.08" y1="6" x2="56.08" y2="13" /><line x1="39.92" y1="6" x2="39.92" y2="13" /><line x1="23.77" y1="6" x2="23.77" y2="13" />
    </g>
  </svg>
);

export default Processor;