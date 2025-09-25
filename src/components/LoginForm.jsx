import React, { useState } from 'react';
import PandaAnimation from './PandaAnimation';

const LoginForm = ({ 
  theme = 'glass',
  onSubmit,
  onSwitchToRegister,
  showForgotPassword = true
}) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [animationState, setAnimationState] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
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

  return (
    <div className={`card shadow-lg mx-auto ${getThemeClass()}`} style={{ maxWidth: '400px', border: 'none' }}>
      <div className="card-body p-4">
        <PandaAnimation animationState={animationState} />
        
        <h2 className="card-title text-center mb-4 fw-bold">
          <i className="fas fa-sign-in-alt me-2"></i>
          Welcome Back!
        </h2>
        
        <form onSubmit={handleSubmit}>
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
                placeholder="Enter your password"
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
          </div>
          
          <div className="mb-3 d-flex justify-content-between align-items-center">
            <div className="form-check">
              <input
                type="checkbox"
                className="form-check-input"
                checked={formData.rememberMe}
                onChange={(e) => handleInputChange('rememberMe', e.target.checked)}
              />
              <label className="form-check-label">Remember me</label>
            </div>
            
            {showForgotPassword && (
              <a href="#!" className={`text-decoration-none ${getLinkClass()}`}>
                Forgot password?
              </a>
            )}
          </div>
          
          <button
            type="submit"
            className={`w-100 btn btn-lg ${getButtonClass()} fw-semibold`}
            disabled={animationState === 'loading'}
          >
            {animationState === 'loading' ? (
              <>
                <i className="fas fa-spinner fa-spin me-2"></i>
                Signing In...
              </>
            ) : (
              <>
                <i className="fas fa-sign-in-alt me-2"></i>
                Sign In
              </>
            )}
          </button>
        </form>
        
        {onSwitchToRegister && (
          <div className="text-center mt-4">
            <span className="text-muted">Don't have an account? </span>
            <button 
              className={`btn btn-link p-0 text-decoration-none ${getLinkClass()}`}
              onClick={onSwitchToRegister}
            >
              Sign up
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginForm;