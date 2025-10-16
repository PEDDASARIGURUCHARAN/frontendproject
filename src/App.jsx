import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminLogin from './pages/AdminLogin';
import AdminRegister from './pages/AdminRegister';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import StudentProfile from './pages/StudentProfile';
import AddAchievement from './pages/AddAchievement';
import ManageAchievements from './pages/ManageAchievements';
import Reports from './pages/Reports';

// Temporary placeholder components for missing pages
const ForgotPassword = () => <div className="container"><h2>Forgot Password</h2><p>Password reset functionality will be implemented here.</p></div>;
const About = () => <div className="container"><h2>About Us</h2><p>Information about the Student Achievement Management System.</p></div>;
const Contact = () => <div className="container"><h2>Contact Us</h2><p>Contact information will be displayed here.</p></div>;
const ManageStudents = () => <div className="container"><h2>Manage Students</h2><p>Admin functionality to manage student accounts.</p></div>;
const NotFound = () => <div className="container"><h2>404 - Page Not Found</h2><p>The page you are looking for does not exist.</p></div>;

// Styles
import './styles/Global.css';
import './styles/Auth.css';
import './styles/Dashboard.css';
import './styles/AdminDashboard.css';
import './styles/Forms.css';
import './styles/Notifications.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null); // 'student' or 'admin'

  // Check if user is already logged in on component mount
  useEffect(() => {
    const user = JSON.parse(sessionStorage.getItem('currentUser'));
    if (user) {
      setIsAuthenticated(true);
      setUserRole(user.role);
    }
  }, []);

  const handleLogin = (role) => {
    setIsAuthenticated(true);
    setUserRole(role);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('currentUser');
    setIsAuthenticated(false);
    setUserRole(null);
  }

  return (
    <Router>
      <ErrorBoundary>
        <Navbar isAuthenticated={isAuthenticated} userRole={userRole} onLogout={handleLogout} />
        <div className="app-container">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/admin" element={<AdminLogin onLogin={handleLogin} />} />
            <Route path="/admin/register" element={<AdminRegister />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            {/* Protected Student Routes */}
            <Route 
              path="/student/dashboard" 
              element={
                isAuthenticated && userRole === 'student' ? 
                <StudentDashboard onLogout={handleLogout} /> : 
                <Navigate to="/" />
              } 
            />
            <Route 
              path="/student/profile" 
              element={
                isAuthenticated && userRole === 'student' ? 
                <StudentProfile /> : 
                <Navigate to="/" />
              } 
            />
            <Route 
              path="/student/add-achievement" 
              element={
                isAuthenticated && userRole === 'student' ? 
                <AddAchievement /> : 
                <Navigate to="/" />
              } 
            />

            {/* Protected Admin Routes */}
            <Route 
              path="/admin/dashboard" 
              element={
                isAuthenticated && userRole === 'admin' ? 
                <AdminDashboard onLogout={handleLogout} /> : 
                <Navigate to="/admin" />
              } 
            />
            <Route 
              path="/admin/manage-achievements" 
              element={
                isAuthenticated && userRole === 'admin' ? 
                <ManageAchievements /> : 
                <Navigate to="/admin" />
              } 
            />
            <Route 
              path="/admin/manage-students" 
              element={
                isAuthenticated && userRole === 'admin' ? 
                <ManageStudents /> : 
                <Navigate to="/admin" />
              } 
            />
            <Route 
              path="/admin/reports" 
              element={
                isAuthenticated && userRole === 'admin' ? 
                <Reports /> : 
                <Navigate to="/admin" />
              } 
            />

            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
      </ErrorBoundary>
    </Router>
  )
}

export default App
