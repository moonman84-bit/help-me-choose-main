import React from 'react';
export const Durability = ({ size = 96, color = '#000000', ...props }) => (
  <svg viewBox="0 0 96 96" width={size} height={size} fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M2 36.97v-19.21c0-6.5,5.27-11.76,11.76-11.76h18.27" stroke={color} strokeWidth="4" strokeMiterlimit="10" />
    <rect x="10" y="14" width="40" height="76" rx="6" ry="6" stroke={color} strokeWidth="4" strokeMiterlimit="10" />
  </svg>
);

export default Durability;