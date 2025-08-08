import React, { useState } from 'react';
import { useAuth } from '../context/authContext';

const Login = ({ onSwitchToSignup }) => {
  const { loginWithEmail, loginWithGoogle, loginWithGitHub } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    try {
      await loginWithEmail(email, password);
    } catch (error) {
      alert("Login error: " + error.message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
    } catch (error) {
      alert("Google login error: " + error.message);
    }
  };

  const handleGitHubLogin = async () => {
    try {
      await loginWithGitHub();
    } catch (error) {
      alert("GitHub login error: " + error.message);
    }
  };

  return (
    <div className="auth-container">
      {/* ✅ Logo at top */}
      <img
        src={require('../assets/logo.png')}
        alt="CodeCartz Logo"
        className="auth-logo"
      />

      <h2>Welcome Back</h2>
      <p>Sign in to your account to continue</p>

      <form onSubmit={handleEmailLogin}>
        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="login-button">Sign In</button>
      </form>

      <button onClick={handleGoogleLogin} className="google-button">
        Sign in with Google
      </button>

      <button onClick={handleGitHubLogin} className="github-button">
        Sign in with GitHub
      </button>

      <div className="switch-link">
        Don’t have an account?{' '}
        <span onClick={onSwitchToSignup}>
          Sign up
        </span>
      </div>
    </div>
  );
};

export default Login;
