import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Dashboard.css';
import '../styles/AdminDashboard.css';

const ManageAchievements = () => {
  // Mock data for achievements
  const [achievements, setAchievements] = useState([
    {
      id: 1,
      studentName: 'Rahul Sharma',
      studentId: 'CS2021001',
      name: 'National Coding Competition Winner',
      type: 'Technical',
      date: '2023-05-15',
      status: 'pending',
      submittedOn: '2023-05-16'
    },
    {
      id: 2,
      studentName: 'Priya Patel',
      studentId: 'CS2021045',
      name: 'State Level Chess Tournament - 2nd Place',
      type: 'Sports',
      date: '2023-04-10',
      status: 'approved',
      submittedOn: '2023-04-12'
    },
    {
      id: 3,
      studentName: 'Amit Kumar',
      studentId: 'EC2021078',
      name: 'Paper Publication in IEEE Conference',
      type: 'Academic',
      date: '2023-06-22',
      status: 'pending',
      submittedOn: '2023-06-25'
    },
    {
      id: 4,
      studentName: 'Sneha Gupta',
      studentId: 'CS2021023',
      name: 'College Cultural Fest - Best Singer',
      type: 'Arts',
      date: '2023-03-18',
      status: 'rejected',
      submittedOn: '2023-03-20',
      rejectionReason: 'Insufficient proof provided'
    }
  ]);

  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAchievement, setSelectedAchievement] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');

  const handleApprove = (id) => {
    setAchievements(achievements.map(achievement => 
      achievement.id === id ? {...achievement, status: 'approved'} : achievement
    ));
    setModalOpen(false);
  };

  const handleReject = (id) => {
    if (!rejectionReason) {
      alert('Please provide a reason for rejection');
      return;
    }
    
    setAchievements(achievements.map(achievement => 
      achievement.id === id ? {...achievement, status: 'rejected', rejectionReason} : achievement
    ));
    setModalOpen(false);
    setRejectionReason('');
  };

  const openModal = (achievement) => {
    setSelectedAchievement(achievement);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedAchievement(null);
    setRejectionReason('');
  };

  const filteredAchievements = achievements.filter(achievement => {
    const matchesFilter = filter === 'all' || achievement.status === filter;
    const matchesSearch = 
      achievement.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      achievement.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      achievement.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      achievement.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="dashboard-container admin-dashboard">
      <header className="dashboard-header">
        <div className="logo">
          <h1>AchieveTrack</h1>
          <span className="admin-badge">Admin</span>
        </div>
        <nav className="dashboard-nav">
          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/achievements" className="active">Achievements</Link>
          <Link to="/admin/students">Students</Link>
          <Link to="/admin/reports">Reports</Link>
          <Link to="/login">Logout</Link>
        </nav>
      </header>

      <main className="dashboard-content">
        <div className="page-header">
          <h2>Manage Student Achievements</h2>
          <p>Review, approve or reject student achievement submissions</p>
        </div>

        <div className="filter-controls">
          <div className="search-box">
            <input 
              type="text" 
              placeholder="Search by name, ID, or achievement..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="filter-buttons">
            <button 
              className={filter === 'all' ? 'active' : ''} 
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button 
              className={filter === 'pending' ? 'active' : ''} 
              onClick={() => setFilter('pending')}
            >
              Pending
            </button>
            <button 
              className={filter === 'approved' ? 'active' : ''} 
              onClick={() => setFilter('approved')}
            >
              Approved
            </button>
            <button 
              className={filter === 'rejected' ? 'active' : ''} 
              onClick={() => setFilter('rejected')}
            >
              Rejected
            </button>
          </div>
        </div>

        <div className="achievements-table">
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Achievement</th>
                <th>Type</th>
                <th>Date</th>
                <th>Submitted</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAchievements.length > 0 ? (
                filteredAchievements.map(achievement => (
                  <tr key={achievement.id}>
                    <td>
                      <div className="student-info">
                        <span className="student-name">{achievement.studentName}</span>
                        <span className="student-id">{achievement.studentId}</span>
                      </div>
                    </td>
                    <td>{achievement.name}</td>
                    <td>{achievement.type}</td>
                    <td>{new Date(achievement.date).toLocaleDateString()}</td>
                    <td>{new Date(achievement.submittedOn).toLocaleDateString()}</td>
                    <td>
                      <span className={`status-badge ${achievement.status}`}>
                        {achievement.status.charAt(0).toUpperCase() + achievement.status.slice(1)}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="view-button"
                          onClick={() => openModal(achievement)}
                        >
                          View
                        </button>
                        {achievement.status === 'pending' && (
                          <>
                            <button 
                              className="approve-button"
                              onClick={() => handleApprove(achievement.id)}
                            >
                              Approve
                            </button>
                            <button 
                              className="reject-button"
                              onClick={() => openModal(achievement)}
                            >
                              Reject
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="no-results">No achievements found matching your criteria</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>

      {modalOpen && selectedAchievement && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Achievement Details</h3>
              <button className="close-button" onClick={closeModal}>×</button>
            </div>
            <div className="modal-body">
              <div className="achievement-details">
                <div className="detail-row">
                  <span className="detail-label">Student:</span>
                  <span className="detail-value">{selectedAchievement.studentName} ({selectedAchievement.studentId})</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Achievement:</span>
                  <span className="detail-value">{selectedAchievement.name}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Type:</span>
                  <span className="detail-value">{selectedAchievement.type}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Date:</span>
                  <span className="detail-value">{new Date(selectedAchievement.date).toLocaleDateString()}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Status:</span>
                  <span className={`status-badge ${selectedAchievement.status}`}>
                    {selectedAchievement.status.charAt(0).toUpperCase() + selectedAchievement.status.slice(1)}
                  </span>
                </div>
                {selectedAchievement.status === 'rejected' && (
                  <div className="detail-row">
                    <span className="detail-label">Rejection Reason:</span>
                    <span className="detail-value">{selectedAchievement.rejectionReason}</span>
                  </div>
                )}
                <div className="detail-row">
                  <span className="detail-label">Proof Document:</span>
                  <button className="view-proof-button">View Document</button>
                </div>
              </div>

              {selectedAchievement.status === 'pending' && (
                <div className="modal-actions">
                  {/* Rejection form */}
                  <div className="rejection-form">
                    <label htmlFor="rejectionReason">Reason for Rejection (if rejecting):</label>
                    <textarea
                      id="rejectionReason"
                      value={rejectionReason}
                      onChange={(e) => setRejectionReason(e.target.value)}
                      placeholder="Provide a reason for rejection"
                      rows="3"
                    ></textarea>
                  </div>
                  
                  <div className="action-buttons">
                    <button 
                      className="approve-button"
                      onClick={() => handleApprove(selectedAchievement.id)}
                    >
                      Approve Achievement
                    </button>
                    <button 
                      className="reject-button"
                      onClick={() => handleReject(selectedAchievement.id)}
                    >
                      Reject Achievement
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageAchievements;