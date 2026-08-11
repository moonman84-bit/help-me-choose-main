import React from 'react';

export const SegmentedProgress = ({ totalSteps = 6, currentStep = 0 }) => {
  // Styles container for the entire progress bar row
  const containerStyle = {
    display: 'flex',
    width: '100%',
    gap: '8px', // Space between the segments
    padding: '0px',
    marginBottom:'22px',
    boxSizing: 'border-box', // Prevents the 100% width overextend issue!
    '@media (maxWidth: 880px)': {
      padding: '0'
    }

  };

  // Styles for individual segment tracks
  const segmentStyle = (isActive) => ({
    height: '4px',
    flex: 1,
    borderRadius: '9999px',
    backgroundColor: isActive ? '#000000' : '#E5E7EB', // Black if active, light gray if not
    transition: 'background-color 0.3s ease' // Smooth transition when steps change
  });

  return (
    <div style={containerStyle}>
      {Array.from({ length: totalSteps }).map((_, index) => {
        // A segment is marked active if its index is less than or equal to the current step
        const isActive = index <= currentStep;
        
        return (
          <div 
            key={index} 
            style={segmentStyle(isActive)} 
          />
        );
      })}
    </div>
  );
};