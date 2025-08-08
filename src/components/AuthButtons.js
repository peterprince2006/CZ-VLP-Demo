import React from 'react';
import { useAuth } from '../context/authContext';

const AuthButtons = () => {
  const { logout } = useAuth();

  return (
    <div>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default AuthButtons;
