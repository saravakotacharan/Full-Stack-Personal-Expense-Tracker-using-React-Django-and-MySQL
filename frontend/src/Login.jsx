
import { useState } from 'react';
import API from './api';

function Login({ onLogin, onRegister, onForgotPassword }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await API.post('token/', {
        username,
        password,
      });

      localStorage.setItem('access_token', response.data.access);
      localStorage.setItem('refresh_token', response.data.refresh);

      onLogin();
    } catch (err) {
      setError('Invalid username or password. Please try again.');
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <h1 className="login-title">Expense Tracker</h1>
        <h2 className="login-heading">Login</h2>

        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            setError('');
          }}
          required
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError('');
          }}
          required
        />

        <p className="forgot-password-link">
          <button
            type="button"
            onClick={onForgotPassword}
          >
            Forgot Password?
          </button>
        </p>

        {error && <p className="error">{error}</p>}

        <button type="submit">Login</button>

        <p>
          Don't have an account?{' '}
          <button type="button" onClick={onRegister}>
            Register
          </button>
        </p>
      </form>
    </div>
  );
}

export default Login;
