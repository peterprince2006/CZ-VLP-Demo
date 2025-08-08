import React, { useState, useEffect } from 'react';
import './App.css';
import { useAuth } from './context/authContext';
import Login from './components/Login';
import Signup from './components/Signup';

function App() {
  const { userLoggedIn, loading, isNewUser } = useAuth();
  const [showSignup, setShowSignup] = useState(false);

  // Automatically open signup page for new users
  useEffect(() => {
    if (isNewUser) {
      setShowSignup(true);
    }
  }, [isNewUser]);

  if (loading) return <h2>Loading...</h2>;

  return (
    <div className="App">
      {/* 🔒 If user is logged in */}
      {userLoggedIn ? (
        showSignup ? (
          // New user just created, complete signup form
          <Signup onSwitchToLogin={() => setShowSignup(false)} />
        ) : (
          // Existing user logged in
          <div>
            <h2>✅ Welcome back!</h2>
            <p>You are logged in to your account.</p>
          </div>
        )
      ) : (
        // 🔓 Not logged in yet
        showSignup ? (
          <Signup onSwitchToLogin={() => setShowSignup(false)} />
        ) : (
          <Login onSwitchToSignup={() => setShowSignup(true)} />
        )
      )}
    </div>
  );
}

export default App;
