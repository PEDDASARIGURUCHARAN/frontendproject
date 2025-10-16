import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/AdminDashboard.css';
import { getAchievements, getUsers, updateAchievementStatus } from '../services/dataService.js';

const AdminDashboard = ({ onLogout }) => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalAchievements: 0,
    pendingApprovals: 0,
    approvedCount: 0,
    rejectedCount: 0
  });

  const [recentSubmissions, setRecentSubmissions] = useState([]);
  
  // Load data from localStorage
  useEffect(() => {
    const achievements = getAchievements();
    const users = getUsers().filter(user => user.role === 'student');
    
    // Calculate stats
    const pendingCount = achievements.filter(a => a.status === 'pending').length;
    const approvedCount = achievements.filter(a => a.status === 'approved').length;
    const rejectedCount = achievements.filter(a => a.status === 'rejected').length;
    
    setStats({
      totalStudents: users.length,
      totalAchievements: achievements.length,
      pendingApprovals: pendingCount,
      approvedCount: approvedCount,
      rejectedCount: rejectedCount
    });
    
    // Get recent submissions (pending achievements)
    const pendingAchievements = achievements
      .filter(a => a.status === 'pending')
      .slice(0, 5); // Get top 5
      
    // Map achievements to include student names
    const submissionsWithNames = pendingAchievements.map(achievement => {
      const student = users.find(u => u.id === achievement.studentId) || { name: 'Unknown Student' };
      return {
        id: achievement.id,
        studentName: student.name,
        studentId: achievement.studentId,
        achievementName: achievement.title,
        type: achievement.category,
        date: achievement.date,
        status: achievement.status
      };
    });
    
    setRecentSubmissions(submissionsWithNames);
  }, []);
  
  // Handle approval/rejection
  const handleStatusChange = (achievementId, newStatus) => {
    // Update in localStorage
    updateAchievementStatus(achievementId, newStatus);
    
    // Update UI
    setRecentSubmissions(prev => 
      prev.map(submission => 
        submission.id === achievementId 
          ? { ...submission, status: newStatus } 
          : submission
      )
    );
    
    // Update stats
    setStats(prev => {
      const newStats = { ...prev };
      newStats.pendingApprovals--;
      
      if (newStatus === 'approved') {
        newStats.approvedCount++;
      } else if (newStatus === 'rejected') {
        newStats.rejectedCount++;
      }
      
      return newStats;
    });
  };

  return (
    <div className="admin-dashboard-container">
      <header className="admin-header">
        <div className="logo">
          <h1>AchieveTrack</h1>
          <span className="admin-badge">Admin</span>
        </div>
        <nav className="admin-nav">
          <Link to="/admin/dashboard" className="active">Dashboard</Link>
          <Link to="/admin/manage-achievements">Manage Achievements</Link>
          <Link to="/admin/manage-students">Manage Students</Link>
          <Link to="/admin/reports">Reports</Link>
        </nav>
        <button className="logout-button" onClick={onLogout}>Logout</button>
      </header>

      <main className="admin-content">
        <div className="admin-welcome">
          <h2>Admin Dashboard</h2>
          <p>Manage student achievements and approvals</p>
        </div>

        <div className="admin-stats">
          <div className="stat-card">
            <h3>Total Students</h3>
            <p className="stat-number">{stats.totalStudents}</p>
          </div>
          <div className="stat-card">
            <h3>Total Achievements</h3>
            <p className="stat-number">{stats.totalAchievements}</p>
          </div>
          <div className="stat-card">
            <h3>Pending Approvals</h3>
            <p className="stat-number">{stats.pendingApprovals}</p>
          </div>
          <div className="stat-card">
            <h3>Approved</h3>
            <p className="stat-number">{stats.approvedCount}</p>
          </div>
          <div className="stat-card">
            <h3>Rejected</h3>
            <p className="stat-number">{stats.rejectedCount}</p>
          </div>
        </div>

        <div className="admin-sections">
          <section className="recent-submissions">
            <div className="section-header">
              <h3>Recent Submissions</h3>
              <Link to="/admin/manage-achievements" className="view-all-link">View All</Link>
            </div>
            <div className="submissions-table-container">
              <table className="submissions-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Achievement</th>
                    <th>Type</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentSubmissions.map(submission => (
                    <tr key={submission.id}>
                      <td>
                        <div className="student-info">
                          <span className="student-name">{submission.studentName}</span>
                          <span className="student-id">{submission.studentId}</span>
                        </div>
                      </td>
                      <td>{submission.achievementName}</td>
                      <td>{submission.type}</td>
                      <td>{new Date(submission.date).toLocaleDateString()}</td>
                      <td>
                        <span className={`status-badge ${submission.status}`}>
                          {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          {submission.status === 'pending' && (
                            <>
                              <button 
                                className="approve-btn" 
                                onClick={() => handleStatusChange(submission.id, 'approved')}
                              >
                                Approve
                              </button>
                              <button 
                                className="reject-btn"
                                onClick={() => handleStatusChange(submission.id, 'rejected')}
                              >
                                Reject
                              </button>
                            </>
                          )}
                          <button className="view-btn">View</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="quick-actions">
            <h3>Quick Actions</h3>
            <div className="action-cards">
              <div className="action-card">
                <span className="material-icons">assignment</span>
                <h4>Review Pending Submissions</h4>
                <p>Review and approve student achievement submissions</p>
                <Link to="/admin/manage-achievements" className="action-link">Go to Approvals</Link>
              </div>
              <div className="action-card">
                <span className="material-icons">people</span>
                <h4>Manage Students</h4>
                <p>View and manage student accounts and profiles</p>
                <Link to="/admin/manage-students" className="action-link">Manage Students</Link>
              </div>
              <div className="action-card">
                <span className="material-icons">assessment</span>
                <h4>Generate Reports</h4>
                <p>Create and export achievement reports</p>
                <Link to="/admin/reports" className="action-link">Generate Reports</Link>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;