
import { useState } from 'react';
import API from './api';

function Register({ onBackToLogin }) {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      await API.post('register/', {
        username: formData.username,
        email: formData.email,
        password: formData.password,
      });

      setMessage('Registration successful! You can now log in.');

      setFormData({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
      });
    } catch (err) {
      const data = err.response?.data;

      if (data) {
        const firstError = Object.values(data).flat()[0];
        setError(String(firstError || 'Registration failed.'));
      } else {
        setError('Unable to connect to the server.');
      }
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1 className="login-title">Expense Tracker</h1>
        <h2 className="login-heading">Register</h2>

        <input
          type="text"
          name="username"
          placeholder="Enter username"
          value={formData.username}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter password (minimum 8 characters)"
          value={formData.password}
          onChange={handleChange}
          minLength="8"
          required
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm password"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
        />

        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}

        <button type="submit">Register</button>

        <p>
          Already have an account?{' '}
          <button type="button" onClick={onBackToLogin}>
            Login
          </button>
        </p>
      </form>
    </div>
  );
}

export default Register;
