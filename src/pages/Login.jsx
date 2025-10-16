import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Auth.css';
import { authenticateUser, initializeData } from '../services/dataService.js';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Initialize sample data when component mounts
  useEffect(() => {
    initializeData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      // Initialize sample data if needed
      initializeData();
      
      // Get users from localStorage
      const users = JSON.parse(localStorage.getItem('users')) || [];
      
      // Find matching user
      const user = users.find(u => 
        u.email === formData.email && 
        u.password === formData.password
      );
      
      if (user) {
        // Store current user in session storage
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        if (onLogin) {
          onLogin('student');
        }
        navigate('/student/dashboard');
      } else {
        // Try the sample user as fallback
        if (formData.email === 'student@example.com' && formData.password === 'password123') {
          const sampleUser = {
            id: 'student1',
            name: 'John Doe',
            email: 'student@example.com',
            role: 'student'
          };
          sessionStorage.setItem('currentUser', JSON.stringify(sampleUser));
          if (onLogin) {
            onLogin('student');
          }
          navigate('/student/dashboard');
        } else {
          setError('Invalid email or password');
        }
      }
    } catch (error) {
      console.error('Login error:', error);
      setError('An error occurred during login');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Student Login</h2>
        <p className="auth-subtitle">Access your extracurricular achievements</p>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>
          
          <div className="form-links">
            <Link to="/forgot-password">Forgot Password?</Link>
          </div>
          
          <button type="submit" className="auth-button">Login</button>
        </form>
        
        <div className="auth-footer">
          <p>Don't have an account? <Link to="/register">Register</Link></p>
          <p>Are you an admin? <Link to="/admin">Admin Login</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;