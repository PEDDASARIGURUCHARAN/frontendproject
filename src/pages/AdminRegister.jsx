import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Auth.css';
import { registerUser, initializeData } from '../services/dataService.js';

const AdminRegister = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError('');
    setSuccess('');

    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Please fill in all required fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      initializeData();
      const { error: regError, user } = registerUser({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: 'admin'
      });

      if (regError) {
        setError(regError);
        return;
      }

      if (user) {
        setSuccess('Admin registered successfully. Redirecting to Admin Login...');
        setTimeout(() => navigate('/admin'), 1500);
      }
    } catch (err) {
      console.error('Admin registration error:', err);
      setError('An error occurred during registration');
    }
  };

  return (
    <div className="auth-container admin-auth">
      <div className="auth-card">
        <h2>Admin Registration</h2>
        <p className="auth-subtitle">Create an administrator account</p>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name*</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email*</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your admin email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password*</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password*</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              required
            />
          </div>

          <button type="submit" className="auth-button">Register</button>
        </form>

        <div className="auth-footer">
          <p>Already an admin? <Link to="/admin">Login</Link></p>
          <p>Are you a student? <Link to="/login">Student Login</Link></p>
        </div>
      </div>
    </div>
  );
};

export default AdminRegister;