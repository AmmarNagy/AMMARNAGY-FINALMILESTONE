import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Login.scss';

function HandleLogin(event, username, password, setError, navigate) {
  event.preventDefault(); // Prevent the default form submission behavior
    const usernameTemp  = 'ammarnagy';
    const passwordTemp = 'ammarnagy';

  // Check if the username and password are valid
  if (username === usernameTemp && password === passwordTemp) {
    console.log('Login successful!');
    setError(false); // Clear any previous error
    navigate('/dashboard/shipments'); // Navigate to the dashboard/shipments page
  } else {
    setError(true)
  }
}

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="login-container">
      <div className="login-modal">
        <h2 className="login-title">Login</h2>
        <form onSubmit={(e) => HandleLogin(e, username, password, setError, navigate)}>
          <div className="form-group">
            <label htmlFor="username" className="form-label">
              Username
            </label>
            <input
              type="text"
              id="username"
              className="form-input"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="form-input"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="login-button">
            Login
          </button>
          {error && <p className="error-message">Incorrect Login Details</p>}
        </form>
      </div>
    </div>
  );
}

export default Login;