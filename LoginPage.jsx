import React, { useState } from 'react';
import { FaEnvelope, FaLock, FaSignInAlt, FaUserPlus } from 'react-icons/fa';

const LoginPage = ({ navigate, onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      const user = {
        id: 1,
        name: email.split('@')[0],
        email: email,
        joinDate: '2024-01-15'
      };
      onLogin(user);
    } else {
      setError('Please fill in all fields');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>
          <FaSignInAlt /> Welcome Back
        </h2>
        
        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>
              <FaEnvelope /> Email
            </label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>
              <FaLock /> Password
            </label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            <FaSignInAlt /> Login
          </button>
        </form>

        <div className="auth-footer">
          <p>Don't have an account?</p>
          <button 
            className="btn btn-secondary"
            onClick={() => navigate('register')}
          >
            <FaUserPlus /> Create Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;