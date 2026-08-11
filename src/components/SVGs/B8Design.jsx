import React from 'react';

export const B8Design= ({ size = 96, color = '#000000', ...props }) => (
  <svg viewBox="0 0 96 96" width={size} height={size} fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M34 24v-9.2c0-.44.36-.8.8-.8h9.2" stroke={color} strokeWidth="4" strokeMiterlimit="10" strokeLinecap="round" />
    <path d="M32.72 6h32.38c3.35 0 6.07 2.72 6.07 6.07v31.86c0 2.32-.4 4.62-1.17 6.8l-11.85 33.22c-1.29 3.63-4.73 6.05-8.58 6.05h-29.5c-3.35 0-6.07-2.72-6.07-6.07 0-.7.12-1.39.35-2.04l11.93-33.46c.23-.65.35-1.34.35-2.04V12.08c0-3.35,2.72-6.07,6.07-6.07h0Z" stroke={color} strokeWidth="4" strokeMiterlimit="10" />
  </svg>
);

export default B8Design