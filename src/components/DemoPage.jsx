import React from 'react';
import LoginSignup from './LoginSignup';
import './DemoPage.css';

const DemoPage = () => {
  return (
    <div className="demo-page">
      <div className="demo-header">
        <h1>Food Delivery App - Login/Signup Demo</h1>
        <p>React component based on Figma design</p>
      </div>
      <LoginSignup />
      <div className="demo-footer">
        <p>Built with React • Styled with CSS • Fully Responsive</p>
      </div>
    </div>
  );
};

export default DemoPage;
