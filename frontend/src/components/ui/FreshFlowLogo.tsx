import React from 'react';

const FreshFlowLogo = () => {
  return (
    <div className="flex justify-center items-center">
      {/* Magic is here: 
        drop-shadow-[0_0_25px_rgba(34,197,94,0.6)] creates the exact neon green 3D glow 
        directly in the browser, perfectly blending with your background.
      */}
      <div className="text-gray-800 drop-shadow-[0_0_25px_rgba(34,197,94,0.6)] hover:drop-shadow-[0_0_35px_rgba(34,197,94,0.9)] transition-all duration-300">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="100"
          height="100"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Isometric Box Base */}
          <path d="M21 8.5a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8.5v7a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 15.5v-7z" />
          <polyline points="3.29 7 12 12 20.71 7" />
          <line x1="12" y1="22" x2="12" y2="12" />
          
          {/* Sprouting Fresh Leaf (Filled with Green) */}
          <path 
            d="M12 12 Q 17 4 23 6 Q 22 13 16 14 Q 12 12 12 12 Z" 
            fill="#22c55e" 
            stroke="#15803d" 
            strokeWidth="1"
          />
        </svg>
      </div>
    </div>
  );
};

export default FreshFlowLogo;