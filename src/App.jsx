import React, { useState } from 'react';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';

function App() {
  const [currentForm, setCurrentForm] = useState('login');
  const [selectedTheme, setSelectedTheme] = useState('glass');

  const handleLogin = (formData) => {
    console.log('Login submitted:', formData);
  };

  const handleRegister = (formData) => {
    console.log('Register submitted:', formData);
  };

  const getToggleButtonClass = (formType) => {
    const baseClass = "w-100 btn fw-semibold";
    if (currentForm === formType) {
      return selectedTheme === 'glass' 
        ? `${baseClass} btn-light` 
        : `${baseClass} btn-primary`;
    } else {
      return selectedTheme === 'glass' 
        ? `${baseClass} btn-outline-light` 
        : `${baseClass} btn-outline-primary`;
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            {/* Theme Selector */}
            <div className="text-center mb-4">
              <label className="text-white fw-semibold me-3">
                <i className="fas fa-palette me-2"></i>
                Select Theme:
              </label>
              <select
                value={selectedTheme}
                onChange={(e) => setSelectedTheme(e.target.value)}
                className="form-select d-inline-block w-auto"
              >
                <option value="glass">Glassmorphic</option>
                <option value="dark">Dark</option>
                <option value="minimal">Minimal</option>
              </select>
            </div>

            {/* Form Toggle */}
            <div className={`card ${selectedTheme}-theme mb-4 theme-toggle`} style={{ border: 'none' }}>
              <div className="card-body p-2">
                <div className="row g-2">
                  <div className="col-6">
                    <button
                      onClick={() => setCurrentForm('login')}
                      className={getToggleButtonClass('login')}
                    >
                      <i className="fas fa-sign-in-alt me-2"></i>
                      Login
                    </button>
                  </div>
                  <div className="col-6">
                    <button
                      onClick={() => setCurrentForm('register')}
                      className={getToggleButtonClass('register')}
                    >
                      <i className="fas fa-user-plus me-2"></i>
                      Register
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div>
              {currentForm === 'login' ? (
                <LoginForm
                  theme={selectedTheme}
                  onSubmit={handleLogin}
                  onSwitchToRegister={() => setCurrentForm('register')}
                />
              ) : (
                <RegisterForm
                  theme={selectedTheme}
                  onSubmit={handleRegister}
                  onSwitchToLogin={() => setCurrentForm('login')}
                />
              )}
            </div>

            {/* Demo Instructions */}
            <div className="text-center mt-4">
              <div className={`card ${selectedTheme}-theme`} style={{ border: 'none' }}>
                <div className="card-body">
                  <h5 className="card-title">
                    <i className="fas fa-lightbulb me-2"></i>Demo Features
                  </h5>
                  <div className="row text-start">
                    <div className="col-12 col-md-4 mb-2">
                      <small><i className="fas fa-keyboard me-2"></i>Type password to see animation</small>
                    </div>
                    <div className="col-12 col-md-4 mb-2">
                      <small><i className="fas fa-check me-2"></i>Submit to see success</small>
                    </div>
                    <div className="col-12 col-md-4 mb-2">
                      <small><i className="fas fa-paint-brush me-2"></i>Try different themes</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;