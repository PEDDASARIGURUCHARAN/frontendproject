import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = ({ isAuthenticated, userRole, onLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
    // Remove user from session storage
    sessionStorage.removeItem('currentUser');
    navigate('/');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-text">AchieveTrack</span>
        </Link>

        <div className="menu-icon" onClick={toggleMenu}>
          <i className={menuOpen ? 'fas fa-times' : 'fas fa-bars'}></i>
        </div>

        <ul className={menuOpen ? 'nav-menu active' : 'nav-menu'}>
          {!isAuthenticated ? (
            // Public navigation links
            <>
              <li className="nav-item">
                <Link to="/" className={`nav-link ${isActive('/')}`}>
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/about" className={`nav-link ${isActive('/about')}`}>
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/contact" className={`nav-link ${isActive('/contact')}`}>
                  Contact
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/register" className={`nav-link ${isActive('/register')}`}>
                  Register
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/admin" className={`nav-link ${isActive('/admin')}`}>
                  Admin
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/" className="nav-link-btn">
                  Login
                </Link>
              </li>
            </>
          ) : userRole === 'student' ? (
            // Student navigation links
            <>
              <li className="nav-item">
                <Link to="/student/dashboard" className={`nav-link ${isActive('/student/dashboard')}`}>
                  Dashboard
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/student/add-achievement" className={`nav-link ${isActive('/student/add-achievement')}`}>
                  Add Achievement
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/student/profile" className={`nav-link ${isActive('/student/profile')}`}>
                  Profile
                </Link>
              </li>
              <li className="nav-item">
                <button onClick={handleLogout} className="nav-link-btn logout">
                  Logout
                </button>
              </li>
            </>
          ) : (
            // Admin navigation links
            <>
              <li className="nav-item">
                <Link to="/admin/dashboard" className={`nav-link ${isActive('/admin/dashboard')}`}>
                  Dashboard
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/admin/manage-achievements" className={`nav-link ${isActive('/admin/manage-achievements')}`}>
                  Achievements
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/admin/manage-students" className={`nav-link ${isActive('/admin/manage-students')}`}>
                  Students
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/admin/reports" className={`nav-link ${isActive('/admin/reports')}`}>
                  Reports
                </Link>
              </li>
              <li className="nav-item">
                <button onClick={handleLogout} className="nav-link-btn logout">
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;