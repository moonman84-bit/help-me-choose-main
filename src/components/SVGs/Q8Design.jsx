import React from 'react';

export const Q8Design= ({ size = 96, color = '#000000', ...props }) => (
  <svg viewBox="0 0 96 96" width={size} height={size} fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M71.7 84c3.71 0 7.01-2.38 8.2-5.9l8.7-25.59c.92-2.71,1.4-5.55,1.4-8.41v-26.28c.02-3.2-2.57-5.81-5.77-5.83,0,0,0,0,0,0H21.62c-3.2.01-5.79,2.62-5.78,5.82,0,0,0,0,0,0v28.44c0,1.43-.24,2.85-.7,4.2l-8.82,25.8c-1.06,3.04.55,6.36,3.59,7.41.6.21,1.24.32,1.87.32h59.92Z" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M24 30v-9.2c0-.44.36-.8.8-.8h9.2" stroke={color} strokeWidth="4" strokeLinecap="round" strokeMiterlimit="10" />
  </svg>
);

export default Q8Design;