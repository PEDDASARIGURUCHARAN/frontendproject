import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Dashboard.css';
import { initializeData, getStudentAchievements } from '../services/dataService.js';

const StudentDashboard = ({ onLogout }) => {
  const navigate = useNavigate();
  const [achievements, setAchievements] = useState([]);
  const [notifications, setNotifications] = useState([]);
  
  useEffect(() => {
    // Initialize data
    initializeData();
    
    // Get current user from session storage
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    
    if (!currentUser) {
      navigate('/login');
      return;
    }
    
    // Load student achievements
    const studentAchievements = getStudentAchievements(currentUser.id);
    setAchievements(studentAchievements);
    
    // Generate notifications based on achievements
    const newNotifications = studentAchievements
      .filter(a => a.status === 'approved' || a.status === 'rejected')
      .map(a => ({
        id: a.id,
        message: a.status === 'approved' 
          ? `Your "${a.name}" achievement has been approved` 
          : `Your "${a.name}" achievement has been rejected`,
        date: new Date(a.submittedOn).toISOString().split('T')[0],
        read: false
      }));
    
    setNotifications(newNotifications);
  }, [navigate]);

  const approvedCount = achievements.filter(a => a.status === 'approved').length;
  const pendingCount = achievements.filter(a => a.status === 'pending').length;
  const unreadNotifications = notifications.filter(n => !n.read).length;

  const markAsRead = (id) => {
    setNotifications(notifications.map(notification => 
      notification.id === id ? { ...notification, read: true } : notification
    ));
  };
  
  const handleLogout = () => {
    sessionStorage.removeItem('currentUser');
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="logo">
          <h1>AchieveTrack</h1>
        </div>
        <nav className="dashboard-nav">
          <Link to="/student/dashboard" className="active">Dashboard</Link>
          <Link to="/student/profile">Profile</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <div className="user-actions">
          <div className="notification-icon">
            <span className="material-icons">notifications</span>
            {unreadNotifications > 0 && <span className="badge">{unreadNotifications}</span>}
          </div>
          <button className="logout-button" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="dashboard-content">
        <div className="dashboard-welcome">
          <h2>Welcome, Student!</h2>
          <p>Track and manage your extracurricular achievements</p>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <h3>Total Achievements</h3>
            <p className="stat-number">{achievements.length}</p>
          </div>
          <div className="stat-card">
            <h3>Approved</h3>
            <p className="stat-number">{approvedCount}</p>
          </div>
          <div className="stat-card">
            <h3>Pending</h3>
            <p className="stat-number">{pendingCount}</p>
          </div>
        </div>

        <div className="dashboard-actions">
          <Link to="/student/add-achievement" className="action-button">
            <span className="material-icons">add_circle</span>
            Add New Achievement
          </Link>
        </div>

        <div className="dashboard-sections">
          <section className="recent-achievements">
            <h3>Recent Achievements</h3>
            <div className="achievements-list">
              {achievements.map(achievement => (
                <div key={achievement.id} className={`achievement-card ${achievement.status}`}>
                  <div className="achievement-header">
                    <h4>{achievement.name}</h4>
                    <span className={`status-badge ${achievement.status}`}>
                      {achievement.status.charAt(0).toUpperCase() + achievement.status.slice(1)}
                    </span>
                  </div>
                  <div className="achievement-details">
                    <p><strong>Type:</strong> {achievement.type}</p>
                    <p><strong>Date:</strong> {new Date(achievement.date).toLocaleDateString()}</p>
                    <p>{achievement.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="notifications-section">
            <h3>Notifications</h3>
            <div className="notifications-list">
              {notifications.length > 0 ? (
                notifications.map(notification => (
                  <div 
                    key={notification.id} 
                    className={`notification-item ${!notification.read ? 'unread' : ''}`}
                    onClick={() => markAsRead(notification.id)}
                  >
                    <p>{notification.message}</p>
                    <span className="notification-date">{notification.date}</span>
                  </div>
                ))
              ) : (
                <p className="no-data">No notifications</p>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;