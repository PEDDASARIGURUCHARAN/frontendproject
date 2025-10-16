import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/Auth.css';
import { authenticateUser, initializeData } from '../services/dataService.js';

const AdminLogin = ({ onLogin }) => {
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
      // For demo purposes, hardcode an admin user if none exists
      const adminEmail = "admin@example.com";
      const adminPassword = "admin123";
      
      // Check if it's the default admin or a stored admin
      if (formData.email === adminEmail && formData.password === adminPassword) {
        const adminUser = {
          id: "admin1",
          name: "Administrator",
          email: adminEmail,
          role: "admin"
        };
        
        // Store admin user in session storage
        sessionStorage.setItem('currentUser', JSON.stringify(adminUser));
        if (onLogin) {
          onLogin('admin');
        }
        navigate('/admin/dashboard');
      } else {
        // Try to find admin in localStorage
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const adminUser = users.find(u => 
          u.email === formData.email && 
          u.password === formData.password && 
          u.role === 'admin'
        );
        
        if (adminUser) {
          sessionStorage.setItem('currentUser', JSON.stringify(adminUser));
          if (onLogin) {
            onLogin('admin');
          }
          navigate('/admin/dashboard');
        } else {
          setError('Invalid admin credentials');
        }
      }
    } catch (error) {
      console.error('Admin login error:', error);
      setError('An error occurred during login');
    }
  };

  return (
    <div className="auth-container admin-auth">
      <div className="auth-card">
        <h2>Admin Login</h2>
        <p className="auth-subtitle">Access the administration panel</p>
        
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
              placeholder="Enter your admin email"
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
          
          <button type="submit" className="auth-button">Login</button>
        </form>
        
        <div className="auth-footer">
          <p>New admin? <Link to="/admin/register">Register</Link></p>
          <p>Are you a student? <Link to="/login">Student Login</Link></p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;