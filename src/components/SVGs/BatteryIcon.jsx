import React from 'react';

export const BatteryIcon = ({ size = 96, color = '#000000', ...props }) => (
  <svg viewBox="0 0 96 96" width={size} height={size} fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect x="25.56" y="16.52" width="44.89" height="69.48" rx="8" ry="8" stroke={color} strokeWidth="4" strokeMiterlimit="10" />
    <rect x="31.56" y="22.52" width="32.89" height="57.48" rx="2" ry="2" fill="none" />
    <path d="M57.59 16.53h-19.18v-6.53c0-1.1.9-2,2-2h15.18c1.1 0 2,.9 2 2v6.53Z" fill={color} />
  </svg>
);

export default BatteryIcon;


