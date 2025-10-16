import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Dashboard.css';
import '../styles/Forms.css';
import { initializeData } from '../services/dataService.js';

const AddAchievement = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    date: '',
    duration: '',
    description: '',
    proof: null
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Initialize data on component mount
  useEffect(() => {
    initializeData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, proof: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.type || !formData.date || !formData.description) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      // Get current user from session storage
      const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
      
      if (!currentUser) {
        setError('You must be logged in to submit an achievement');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
        return;
      }

      // Create achievement object
      const achievement = {
        id: Date.now().toString(),
        studentId: currentUser.id,
        name: formData.name,
        type: formData.type,
        date: formData.date,
        duration: formData.duration || '0',
        description: formData.description,
        proofSubmitted: formData.proof ? true : false,
        submittedOn: new Date().toISOString(),
        status: 'pending'
      };

      // Get existing achievements or initialize empty array
      const existingAchievements = JSON.parse(localStorage.getItem('achievements')) || [];
      
      // Add new achievement
      existingAchievements.push(achievement);
      
      // Save to localStorage
      localStorage.setItem('achievements', JSON.stringify(existingAchievements));
      
      setSuccess('Achievement submitted successfully! It is now pending approval.');
      
      // Reset form after submission
      setTimeout(() => {
        navigate('/student/dashboard');
      }, 2000);
    } catch (err) {
      setError('Error submitting achievement. Please try again.');
      console.error(err);
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="logo">
          <h1>AchieveTrack</h1>
        </div>
        <nav className="dashboard-nav">
          <Link to="/student/dashboard">Dashboard</Link>
          <Link to="/student/profile">Profile</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>

      <main className="dashboard-content">
        <div className="page-header">
          <h2>Add New Achievement</h2>
          <p>Submit your extracurricular achievement for approval</p>
        </div>

        <div className="form-container">
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Achievement Name*</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter the name of your achievement"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="type">Achievement Type*</label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                required
              >
                <option value="">Select Type</option>
                <option value="Sports">Sports</option>
                <option value="Arts">Arts</option>
                <option value="Technical">Technical</option>
                <option value="Academic">Academic</option>
                <option value="Volunteering">Volunteering</option>
                <option value="Leadership">Leadership</option>
                <option value="Other">Other</option>
              </select>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="date">Date*</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="duration">Duration (hours)</label>
                <input
                  type="number"
                  id="duration"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="Duration in hours"
                  min="0"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="description">Description or Role*</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your achievement or role (e.g., Team Captain, Organizer)"
                rows="4"
                required
              ></textarea>
            </div>
            
            <div className="form-group">
              <label htmlFor="proof">Upload Proof*</label>
              <div className="file-input-container">
                <input
                  type="file"
                  id="proof"
                  name="proof"
                  onChange={handleFileChange}
                  accept=".pdf,.jpg,.jpeg,.png"
                  required
                />
                <p className="file-input-help">Upload certificate, photo, or document (Max: 5MB)</p>
              </div>
            </div>
            
            <div className="form-actions">
              <button type="button" className="cancel-button" onClick={() => navigate('/student/dashboard')}>
                Cancel
              </button>
              <button type="submit" className="submit-button">
                Submit Achievement
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default AddAchievement;