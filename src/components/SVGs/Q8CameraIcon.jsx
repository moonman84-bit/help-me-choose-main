import React from 'react';

export const Q8CameraIcon = ({ size = 96, color = '#040000', ...props }) => (
  <svg
    viewBox="0 0 96 96"
    width={size}
    height={size}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    {/* Small top right indicator circle */}
    <circle 
      cx="49.42" 
      cy="38.37" 
      r="1.87" 
      stroke={color} 
      strokeMiterlimit="10" 
    />
    
    {/* Camera lenses (Filled elements) */}
    <path
      d="M36.26 25.93c0 5.12-4.15 9.27-9.27 9.27s-9.27-4.15-9.27-9.27,4.15-9.27,9.27-9.27,9.27 4.15,9.27 9.27h0"
      fill={color}
    />
    <path
      d="M36.26 51.37c0 5.12-4.15 9.27-9.27 9.27s-9.27-4.15-9.27-9.27,4.15-9.27,9.27-9.27h0c5.12,0,9.27,4.15,9.27 9.27h0"
      fill={color}
    />
    <path
      d="M36.26 76.81c0 5.12-4.15 9.27-9.27 9.27s-9.27-4.15-9.27-9.27,4.15-9.27,9.27-9.27,9.27 4.15,9.27 9.27h0"
      fill={color}
    />
    
    {/* Inner vertical camera housing container */}
    <path
      d="M27.01 12.31h0c7.19 0 13.02 5.83 13.02 13.02v52.16c0 7.19-5.83 13.01-13.02 13.01h0c-7.19 0-13.02-5.83-13.02-13.01V25.32c0-7.19,5.83-13.02,13.02-13.02Z"
      stroke={color}
      strokeWidth="3"
      strokeMiterlimit="10"
    />
    
    {/* Outer L-shaped layout frame border */}
    <path 
      d="M6 92V6h86" 
      stroke={color} 
      strokeWidth="4" 
      strokeLinejoin="round" 
    />
  </svg>
);
export default Q8CameraIcon;