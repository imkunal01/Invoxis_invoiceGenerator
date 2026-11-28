import React, { useState } from 'react';
import './LoginSignup.css';

const LoginSignup = () => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (!isLoginMode && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      if (isLoginMode) {
        console.log('Login attempt:', formData);
        // Handle login logic here
        alert('Login functionality would be implemented here');
      } else {
        console.log('Signup attempt:', formData);
        // Handle signup logic here
        alert('Signup functionality would be implemented here');
      }
    }
  };

  const handleGoogleSignIn = () => {
    console.log('Google sign-in clicked');
    // Handle Google sign-in logic here
    alert('Google sign-in functionality would be implemented here');
  };

  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
    setFormData({ email: '', password: '', confirmPassword: '' });
    setErrors({});
  };

  return (
    <div className="login-signup-container">
      {/* Food Header Section */}
      <div className="food-header">
        <div className="food-background">
          <div className="food-items">
            {/* Top Row */}
            <div className="food-row top-row">
              <div className="food-bowl lentil-dish"></div>
              <div className="food-bowl curry-dish"></div>
              <div className="food-bowl dal-dish"></div>
            </div>
            
            {/* Middle Row */}
            <div className="food-row middle-row">
              <div className="food-plate vada-plate"></div>
              <div className="food-bowl rice-bowl"></div>
              <div className="food-bowl raita-bowl"></div>
              <div className="food-bowl chutney-bowl"></div>
              <div className="food-bowl vegetable-dish"></div>
            </div>
            
            {/* Bottom Row */}
            <div className="food-row bottom-row">
              <div className="food-bowl biryani-bowl"></div>
              <div className="food-bowl papad-bowl"></div>
            </div>
          </div>
        </div>
        
        {/* Sanskrit Text Overlay */}
        <div className="sanskrit-text">
          संरक्षण सार्द्धयम
        </div>
      </div>

      {/* Login/Signup Form Section */}
      <div className="form-section">
        <div className="form-container">
          {/* Mode Toggle Button */}
          <button 
            className="mode-toggle-btn"
            onClick={toggleMode}
          >
            {isLoginMode ? 'LogIn/SignUp' : 'SignUp/LogIn'}
          </button>

          {/* Form */}
          <form onSubmit={handleSubmit} className="auth-form">
            {/* Email Input */}
            <div className="input-group">
              <div className="input-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="#8B4513" strokeWidth="2" fill="none"/>
                  <path d="M22 6L12 13L2 6" stroke="#8B4513" strokeWidth="2" fill="none"/>
                </svg>
              </div>
              <input
                type="email"
                name="email"
                placeholder="Enter Your Email"
                value={formData.email}
                onChange={handleInputChange}
                className={`form-input ${errors.email ? 'error' : ''}`}
              />
              <div className="input-underline"></div>
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            {/* Password Input */}
            <div className="input-group">
              <div className="input-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" stroke="#8B4513" strokeWidth="2" fill="none"/>
                  <circle cx="12" cy="16" r="1" fill="#8B4513"/>
                  <path d="M7 11V7C7 5.67392 7.52678 4.40215 8.46447 3.46447C9.40215 2.52678 10.6739 2 12 2C13.3261 2 14.5979 2.52678 15.5355 3.46447C16.4732 4.40215 17 5.67392 17 7V11" stroke="#8B4513" strokeWidth="2" fill="none"/>
                </svg>
              </div>
              <input
                type="password"
                name="password"
                placeholder="Enter Your Password"
                value={formData.password}
                onChange={handleInputChange}
                className={`form-input ${errors.password ? 'error' : ''}`}
              />
              <div className="input-underline"></div>
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            {/* Confirm Password Input (Signup only) */}
            {!isLoginMode && (
              <div className="input-group">
                <div className="input-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" stroke="#8B4513" strokeWidth="2" fill="none"/>
                    <circle cx="12" cy="16" r="1" fill="#8B4513"/>
                    <path d="M7 11V7C7 5.67392 7.52678 4.40215 8.46447 3.46447C9.40215 2.52678 10.6739 2 12 2C13.3261 2 14.5979 2.52678 15.5355 3.46447C16.4732 4.40215 17 5.67392 17 7V11" stroke="#8B4513" strokeWidth="2" fill="none"/>
                  </svg>
                </div>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Your Password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                />
                <div className="input-underline"></div>
                {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
              </div>
            )}

            {/* Submit Button */}
            <button type="submit" className="submit-btn">
              {isLoginMode ? 'Login' : 'Sign Up'}
            </button>
          </form>

          {/* Register Link */}
          <p className="register-text">
            Register as a new user
          </p>

          {/* Google Sign In Button */}
          <button className="google-signin-btn" onClick={handleGoogleSignIn}>
            <div className="google-icon">
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            </div>
            Sign in with Google
          </button>
        </div>

        {/* Decorative Orange Shapes */}
        <div className="decorative-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
