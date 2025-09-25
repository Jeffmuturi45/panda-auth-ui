import React from 'react';
import { usePasswordStrength } from '../hooks/usePasswordStrength';

const PasswordStrength = ({ password }) => {
  const strength = usePasswordStrength(password);
  
  const getStrengthBars = () => {
    const bars = [];
    const colors = {
      red: 'bg-red-500',
      orange: 'bg-orange-500',
      yellow: 'bg-yellow-500',
      lightgreen: 'bg-green-400',
      green: 'bg-green-500',
      darkgreen: 'bg-green-600'
    };
    
    for (let i = 0; i < 5; i++) {
      bars.push(
        <div
          key={i}
          className={`h-1 rounded-full transition-all duration-300 ${
            i < Object.keys(colors).indexOf(strength.color) + 1 
              ? colors[strength.color] 
              : 'bg-gray-300'
          }`}
        />
      );
    }
    
    return bars;
  };
  
  return (
    <div className="mt-2">
      <div className="flex gap-1 mb-1">
        {getStrengthBars()}
      </div>
      <p className={`text-xs text-${strength.color}-500`}>
        {strength.label}
      </p>
    </div>
  );
};

export default PasswordStrength;