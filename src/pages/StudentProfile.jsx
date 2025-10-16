import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Dashboard.css';
import '../styles/Forms.css';

const StudentProfile = () => {
  // Mock student data
  const [profile, setProfile] = useState({
    name: 'Rahul Sharma',
    email: 'rahul.sharma@example.com',
    rollNumber: 'CS2021001',
    department: 'Computer Science',
    year: '3rd Year',
    joinedOn: '2021-08-15',
    achievements: 12,
    pendingApprovals: 2
  });

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: profile.name,
    email: profile.email,
    department: profile.department,
    year: profile.year,
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Password validation if changing password
    if (formData.newPassword) {
      if (formData.newPassword !== formData.confirmPassword) {
        setMessage({ type: 'error', text: 'New passwords do not match' });
        return;
      }
      
      if (formData.currentPassword === '') {
        setMessage({ type: 'error', text: 'Current password is required to change password' });
        return;
      }
      
      // In a real app, you would verify the current password with backend
    }
    
    // Update profile (in a real app, this would be an API call)
    setProfile({
      ...profile,
      name: formData.name,
      email: formData.email,
      department: formData.department,
      year: formData.year
    });
    
    setMessage({ type: 'success', text: 'Profile updated successfully' });
    setIsEditing(false);
    
    // Clear password fields
    setFormData({
      ...formData,
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    
    // Clear message after 3 seconds
    setTimeout(() => {
      setMessage({ type: '', text: '' });
    }, 3000);
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="logo">
          <h1>AchieveTrack</h1>
        </div>
        <nav className="dashboard-nav">
          <Link to="/student/dashboard">Dashboard</Link>
          <Link to="/student/profile" className="active">Profile</Link>
          <Link to="/student/achievements">My Achievements</Link>
          <Link to="/login">Logout</Link>
        </nav>
      </header>

      <main className="dashboard-content">
        <div className="page-header">
          <h2>Student Profile</h2>
          <p>View and manage your personal information</p>
        </div>

        <div className="profile-container">
          {message.text && (
            <div className={`${message.type}-message`}>
              {message.text}
            </div>
          )}
          
          <div className="profile-header">
            <div className="profile-avatar">
              {profile.name.charAt(0)}
            </div>
            <div className="profile-summary">
              <h3>{profile.name}</h3>
              <p>{profile.rollNumber} | {profile.department} | {profile.year}</p>
              <p>Member since: {new Date(profile.joinedOn).toLocaleDateString()}</p>
              <div className="profile-stats">
                <div className="stat-item">
                  <span className="stat-value">{profile.achievements}</span>
                  <span className="stat-label">Achievements</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">{profile.pendingApprovals}</span>
                  <span className="stat-label">Pending</span>
                </div>
              </div>
            </div>
            {!isEditing && (
              <button 
                className="edit-profile-button"
                onClick={() => setIsEditing(true)}
              >
                Edit Profile
              </button>
            )}
          </div>

          {isEditing ? (
            <div className="form-container">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="department">Department</label>
                    <select
                      id="department"
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      required
                    >
                      <option value="Computer Science">Computer Science</option>
                      <option value="Electronics">Electronics</option>
                      <option value="Mechanical">Mechanical</option>
                      <option value="Civil">Civil</option>
                      <option value="Electrical">Electrical</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="year">Year</label>
                    <select
                      id="year"
                      name="year"
                      value={formData.year}
                      onChange={handleChange}
                      required
                    >
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                    </select>
                  </div>
                </div>
                
                <div className="section-divider">
                  <h4>Change Password (Optional)</h4>
                </div>
                
                <div className="form-group">
                  <label htmlFor="currentPassword">Current Password</label>
                  <input
                    type="password"
                    id="currentPassword"
                    name="currentPassword"
                    value={formData.currentPassword}
                    onChange={handleChange}
                    placeholder="Enter your current password"
                  />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="newPassword">New Password</label>
                    <input
                      type="password"
                      id="newPassword"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleChange}
                      placeholder="Enter new password"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="confirmPassword">Confirm New Password</label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirm new password"
                    />
                  </div>
                </div>
                
                <div className="form-actions">
                  <button 
                    type="button" 
                    className="cancel-button"
                    onClick={() => {
                      setIsEditing(false);
                      setFormData({
                        name: profile.name,
                        email: profile.email,
                        department: profile.department,
                        year: profile.year,
                        currentPassword: '',
                        newPassword: '',
                        confirmPassword: ''
                      });
                    }}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="submit-button">
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="profile-details">
              <div className="detail-section">
                <h4>Personal Information</h4>
                <div className="detail-row">
                  <span className="detail-label">Full Name:</span>
                  <span className="detail-value">{profile.name}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Email:</span>
                  <span className="detail-value">{profile.email}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Roll Number:</span>
                  <span className="detail-value">{profile.rollNumber}</span>
                </div>
              </div>
              
              <div className="detail-section">
                <h4>Academic Information</h4>
                <div className="detail-row">
                  <span className="detail-label">Department:</span>
                  <span className="detail-value">{profile.department}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Year:</span>
                  <span className="detail-value">{profile.year}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default StudentProfile;