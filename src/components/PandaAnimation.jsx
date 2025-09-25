import React from 'react';

const PandaAnimation = ({ animationState }) => {
  return (
    <div className={`panda-container text-center mb-4 ${animationState}`}>
      <div className="position-relative d-inline-block">
        <svg 
          width="120" 
          height="120" 
          viewBox="0 0 200 200" 
          className={`${animationState === 'loading' ? 'loading' : ''}`}
        >
          {/* Head */}
          <circle cx="100" cy="100" r="40" fill="white" stroke="#333" strokeWidth="2"/>
          
          {/* Ears */}
          <circle cx="75" cy="75" r="15" fill="#333"/>
          <circle cx="125" cy="75" r="15" fill="#333"/>
          
          {/* Eyes */}
          <circle 
            cx="85" 
            cy="95" 
            r="8" 
            fill="#333" 
            className="panda-eyes transition-all"
            style={{
              transition: 'all 0.3s ease',
              transform: animationState === 'typing' ? 'scaleY(0.3)' : 'scaleY(1)'
            }}
          />
          <circle 
            cx="115" 
            cy="95" 
            r="8" 
            fill="#333" 
            className="panda-eyes transition-all"
            style={{
              transition: 'all 0.3s ease',
              transform: animationState === 'typing' ? 'scaleY(0.3)' : 'scaleY(1)'
            }}
          />
          
          {/* Eye patches */}
          <ellipse cx="85" cy="95" rx="12" ry="8" fill="#333" opacity="0.3"/>
          <ellipse cx="115" cy="95" rx="12" ry="8" fill="#333" opacity="0.3"/>
          
          {/* Nose */}
          <ellipse cx="100" cy="110" rx="5" ry="3" fill="#333"/>
          
          {/* Mouth */}
          <path 
            d={animationState === 'success' 
              ? "M 90 120 Q 100 130 110 120" 
              : "M 90 120 Q 100 115 110 120"} 
            fill="none" 
            stroke="#333" 
            strokeWidth="2"
            className="panda-mouth transition-all"
            style={{ transition: 'all 0.3s ease' }}
          />
        </svg>
        
        {/* Wave animation */}
        {animationState === 'idle' && (
          <div className="wave-animation position-absolute bottom-0 start-50 translate-middle-x">
            {[0, 1, 2].map(i => (
              <span 
                key={i}
                style={{ '--i': i }}
                className="mx-1 rounded-circle bg-dark"
                style={{ width: '4px', height: '4px' }}
              ></span>
            ))}
          </div>
        )}
        
        {/* Success badge */}
        {animationState === 'success' && (
          <div className="position-absolute top-0 end-0">
            <span className="badge bg-success rounded-circle p-2">
              <i className="fas fa-check"></i>
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default PandaAnimation;