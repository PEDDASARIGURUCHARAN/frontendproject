import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Dashboard.css';
import '../styles/AdminDashboard.css';

const Reports = () => {
  const [reportType, setReportType] = useState('achievement');
  const [dateRange, setDateRange] = useState('month');
  const [department, setDepartment] = useState('all');
  const [year, setYear] = useState('all');
  
  // Mock data for charts
  const achievementData = {
    labels: ['Sports', 'Technical', 'Arts', 'Academic', 'Volunteering', 'Leadership'],
    values: [42, 78, 35, 65, 28, 22]
  };

  return (
    <div className="dashboard-container admin-dashboard">
      <header className="dashboard-header">
        <div className="logo">
          <h1>AchieveTrack</h1>
          <span className="admin-badge">Admin</span>
        </div>
        <nav className="dashboard-nav">
          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/achievements">Achievements</Link>
          <Link to="/admin/students">Students</Link>
          <Link to="/admin/reports" className="active">Reports</Link>
          <Link to="/login">Logout</Link>
        </nav>
      </header>

      <main className="dashboard-content">
        <div className="page-header">
          <h2>Reports & Analytics</h2>
          <p>Generate and view reports on student achievements</p>
        </div>

        <div className="report-controls">
          <div className="control-group">
            <label htmlFor="reportType">Report Type</label>
            <select 
              id="reportType" 
              value={reportType} 
              onChange={(e) => setReportType(e.target.value)}
            >
              <option value="achievement">Achievement Distribution</option>
              <option value="student">Student Participation</option>
              <option value="approval">Approval Rate</option>
              <option value="trend">Monthly Trend</option>
            </select>
          </div>
          
          <div className="control-group">
            <label htmlFor="dateRange">Date Range</label>
            <select 
              id="dateRange" 
              value={dateRange} 
              onChange={(e) => setDateRange(e.target.value)}
            >
              <option value="week">Last Week</option>
              <option value="month">Last Month</option>
              <option value="quarter">Last Quarter</option>
              <option value="year">Last Year</option>
              <option value="all">All Time</option>
            </select>
          </div>
          
          <div className="control-group">
            <label htmlFor="department">Department</label>
            <select 
              id="department" 
              value={department} 
              onChange={(e) => setDepartment(e.target.value)}
            >
              <option value="all">All Departments</option>
              <option value="cs">Computer Science</option>
              <option value="ec">Electronics</option>
              <option value="me">Mechanical</option>
              <option value="ce">Civil</option>
              <option value="ee">Electrical</option>
            </select>
          </div>
          
          <div className="control-group">
            <label htmlFor="year">Year</label>
            <select 
              id="year" 
              value={year} 
              onChange={(e) => setYear(e.target.value)}
            >
              <option value="all">All Years</option>
              <option value="1">1st Year</option>
              <option value="2">2nd Year</option>
              <option value="3">3rd Year</option>
              <option value="4">4th Year</option>
            </select>
          </div>
          
          <button className="generate-report-btn">Generate Report</button>
        </div>

        <div className="report-container">
          <div className="report-header">
            <h3>
              {reportType === 'achievement' && 'Achievement Distribution'}
              {reportType === 'student' && 'Student Participation'}
              {reportType === 'approval' && 'Approval Rate Analysis'}
              {reportType === 'trend' && 'Monthly Achievement Trend'}
            </h3>
            <div className="report-actions">
              <button className="export-btn">Export PDF</button>
              <button className="export-btn">Export CSV</button>
              <button className="print-btn">Print</button>
            </div>
          </div>
          
          <div className="report-content">
            {reportType === 'achievement' && (
              <div className="chart-container">
                <div className="chart-placeholder">
                  <div className="bar-chart">
                    {achievementData.labels.map((label, index) => (
                      <div className="chart-item" key={index}>
                        <div 
                          className="bar" 
                          style={{ 
                            height: `${achievementData.values[index] * 100 / Math.max(...achievementData.values)}%`,
                            backgroundColor: `hsl(${index * 60}, 70%, 60%)`
                          }}
                        >
                          <span className="bar-value">{achievementData.values[index]}</span>
                        </div>
                        <div className="bar-label">{label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="chart-summary">
                  <h4>Summary</h4>
                  <p>Total Achievements: <strong>270</strong></p>
                  <p>Most Common Type: <strong>Technical (78)</strong></p>
                  <p>Least Common Type: <strong>Leadership (22)</strong></p>
                  <p>Average per Student: <strong>3.2</strong></p>
                </div>
              </div>
            )}
            
            {reportType === 'student' && (
              <div className="chart-container">
                <div className="chart-placeholder">
                  <p className="placeholder-text">Student Participation Chart</p>
                  <p>Showing participation data across departments and years</p>
                </div>
              </div>
            )}
            
            {reportType === 'approval' && (
              <div className="chart-container">
                <div className="chart-placeholder">
                  <p className="placeholder-text">Approval Rate Analysis</p>
                  <p>Showing approval, rejection, and pending rates</p>
                </div>
              </div>
            )}
            
            {reportType === 'trend' && (
              <div className="chart-container">
                <div className="chart-placeholder">
                  <p className="placeholder-text">Monthly Achievement Trend</p>
                  <p>Showing achievement submission trends over time</p>
                </div>
              </div>
            )}
          </div>
          
          <div className="data-table">
            <h4>Detailed Data</h4>
            <table>
              <thead>
                <tr>
                  <th>Achievement Type</th>
                  <th>Count</th>
                  <th>Percentage</th>
                  <th>Avg. Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Technical</td>
                  <td>78</td>
                  <td>28.9%</td>
                  <td>45 hours</td>
                </tr>
                <tr>
                  <td>Academic</td>
                  <td>65</td>
                  <td>24.1%</td>
                  <td>32 hours</td>
                </tr>
                <tr>
                  <td>Sports</td>
                  <td>42</td>
                  <td>15.6%</td>
                  <td>28 hours</td>
                </tr>
                <tr>
                  <td>Arts</td>
                  <td>35</td>
                  <td>13.0%</td>
                  <td>24 hours</td>
                </tr>
                <tr>
                  <td>Volunteering</td>
                  <td>28</td>
                  <td>10.4%</td>
                  <td>18 hours</td>
                </tr>
                <tr>
                  <td>Leadership</td>
                  <td>22</td>
                  <td>8.1%</td>
                  <td>36 hours</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Reports;