import React from "react";

const duration = 32; // in seconds
const circleCount = 8;
const delay = 4;
const Header: React.FC = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-28 bg-black flex items-center justify-center overflow-hidden z-50">
      
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 200 100"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0"
      >
        {Array.from({ length: circleCount }).map((_, i) => {
          const delay = (i * duration) / circleCount;
          
          return (
            <circle
              key={i}
              cx="100"
              cy="50"
              r="0"
              fill="none"
              stroke={`hsl(0, 0%, ${1 + i * 10}%)`} 
              strokeWidth="2"
            >
              <animate
                attributeName="r"
                from="0"
                to="120"
                dur={`${duration}s`}
                begin={`${delay}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                from="1"
                to="0"
                dur={`${duration}s`}
                begin={`${delay}s`}
                repeatCount="indefinite"
              />
            </circle>
          );
        })}
      </svg>

      <h1 className="relative z-10 text-white text-2xl font-semibold">
      </h1>
    </div>
  );
};

export default Header;
