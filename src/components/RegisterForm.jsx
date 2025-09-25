import React, { useState } from 'react';
import PandaAnimation from './PandaAnimation';

const RegisterForm = ({ 
  theme = 'glass',
  onSubmit,
  onSwitchToLogin
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [animationState, setAnimationState] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    
    if (!formData.agreeToTerms) {
      alert("Please agree to the terms and conditions");
      return;
    }
    
    setAnimationState('loading');
    
    setTimeout(() => {
      setAnimationState('success');
      if (onSubmit) onSubmit(formData);
      setTimeout(() => setAnimationState('idle'), 2000);
    }, 1500);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (field === 'password') {
      setAnimationState(value ? 'typing' : 'idle');
    }
  };

  const getPasswordStrength = () => {
    if (!formData.password) return 0;
    
    let strength = 0;
    if (formData.password.length >= 8) strength++;
    if (/[a-z]/.test(formData.password)) strength++;
    if (/[A-Z]/.test(formData.password)) strength++;
    if (/[0-9]/.test(formData.password)) strength++;
    if (/[^a-zA-Z0-9]/.test(formData.password)) strength++;
    
    return Math.min(strength, 4);
  };

  // Get theme classes
  const getThemeClass = () => {
    return `${theme}-theme`;
  };

  const getButtonClass = () => {
    switch (theme) {
      case 'glass': return 'btn-glass';
      case 'dark': return 'btn-primary';
      default: return 'btn-dark';
    }
  };

  const getLinkClass = () => {
    switch (theme) {
      case 'glass': return 'text-white';
      case 'dark': return 'text-white';
      default: return 'text-primary';
    }
  };

  const strength = getPasswordStrength();
  const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = ['danger', 'warning', 'info', 'success', 'success'];

  return (
    <div className={`card shadow-lg mx-auto ${getThemeClass()}`} style={{ maxWidth: '400px', border: 'none' }}>
      <div className="card-body p-4">
        <PandaAnimation animationState={animationState} />
        
        <h2 className="card-title text-center mb-4 fw-bold">
          <i className="fas fa-user-plus me-2"></i>
          Create Account
        </h2>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">
              <i className="fas fa-user me-2"></i>
              Full Name
            </label>
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              required
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label fw-semibold">
              <i className="fas fa-envelope me-2"></i>
              Email Address
            </label>
            <input
              type="email"
              className="form-control form-control-lg"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              required
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label fw-semibold">
              <i className="fas fa-lock me-2"></i>
              Password
            </label>
            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control form-control-lg"
                placeholder="Create a password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                required
              />
              <button
                type="button"
                className={`btn ${theme === 'glass' ? 'btn-outline-light' : 'btn-outline-secondary'}`}
                onClick={() => setShowPassword(!showPassword)}
              >
                <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              </button>
            </div>
            
            {formData.password && (
              <div className="mt-2">
                <div className={`password-strength strength-${strength}`}></div>
                <small className={`text-${strengthColors[strength]}`}>
                  {strengthLabels[strength]}
                </small>
              </div>
            )}
          </div>
          
          <div className="mb-3">
            <label className="form-label fw-semibold">
              <i className="fas fa-lock me-2"></i>
              Confirm Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              className="form-control form-control-lg"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
              required
            />
            {formData.confirmPassword && formData.password !== formData.confirmPassword && (
              <small className="text-danger">Passwords don't match</small>
            )}
          </div>
          
          <div className="mb-3">
            <div className="form-check">
              <input
                type="checkbox"
                className="form-check-input"
                checked={formData.agreeToTerms}
                onChange={(e) => handleInputChange('agreeToTerms', e.target.checked)}
              />
              <label className="form-check-label">
                I agree to the <a href="#!" className={`text-decoration-none ${getLinkClass()}`}>Terms and Conditions</a>
              </label>
            </div>
          </div>
          
          <button
            type="submit"
            className={`w-100 btn btn-lg ${getButtonClass()} fw-semibold`}
            disabled={animationState === 'loading'}
          >
            {animationState === 'loading' ? (
              <>
                <i className="fas fa-spinner fa-spin me-2"></i>
                Creating Account...
              </>
            ) : (
              <>
                <i className="fas fa-user-plus me-2"></i>
                Create Account
              </>
            )}
          </button>
        </form>
        
        {onSwitchToLogin && (
          <div className="text-center mt-4">
            <span className="text-muted">Already have an account? </span>
            <button 
              className={`btn btn-link p-0 text-decoration-none ${getLinkClass()}`}
              onClick={onSwitchToLogin}
            >
              Sign in
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RegisterForm;