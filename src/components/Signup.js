import React, { useState } from 'react';
import { useAuth } from '../context/authContext';

const Signup = ({ onSwitchToLogin }) => {
  const { signupWithEmail } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPass, setConfirmPass] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    if (password !== confirmPass) {
      alert("❌ Passwords do not match!");
      return;
    }
    try {
      await signupWithEmail(email, password);
      alert("✅ Account created successfully");
    } catch (error) {
      alert("Signup error: " + error.message);
    }
  };

  return (
    <div className="auth-container">
      {/* ✅ CodeCartz logo at the top */}
      <img
        src={require('../assets/logo.png')}
        alt="CodeCartz Logo"
        className="auth-logo"
      />

      <h2>Create Account</h2>
      <p>Sign up to get started with your account</p>

      <form onSubmit={handleSignup}>
        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter your full name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />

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

        <label>Confirm Password</label>
        <input
          type="password"
          placeholder="Confirm your password"
          value={confirmPass}
          onChange={(e) => setConfirmPass(e.target.value)}
          required
        />

        <button type="submit" className="login-button">Create Account</button>
      </form>

      <div className="switch-link">
        Already have an account?{' '}
        <span onClick={onSwitchToLogin}>
          Sign in
        </span>
      </div>
    </div>
  );
};

export default Signup;
