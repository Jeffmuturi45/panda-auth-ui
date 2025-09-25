import { useState, useMemo } from 'react';

export const usePasswordStrength = (password) => {
  const strength = useMemo(() => {
    if (!password) return { score: 0, label: 'Empty', color: 'gray' };
    
    let score = 0;
    
    // Length check
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    
    // Character variety
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;
    
    const strengthMap = [
      { label: 'Very Weak', color: 'red' },
      { label: 'Weak', color: 'orange' },
      { label: 'Fair', color: 'yellow' },
      { label: 'Good', color: 'lightgreen' },
      { label: 'Strong', color: 'green' },
      { label: 'Very Strong', color: 'darkgreen' }
    ];
    
    return strengthMap[Math.min(score, strengthMap.length - 1)];
  }, [password]);
  
  return strength;
};