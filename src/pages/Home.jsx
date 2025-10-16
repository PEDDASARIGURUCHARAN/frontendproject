import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Track Your Extracurricular Achievements</h1>
          <p>A comprehensive platform for students to document, manage, and showcase their extracurricular activities and achievements.</p>
          <div className="hero-buttons">
            <Link to="/register" className="btn btn-primary">Get Started</Link>
            <Link to="/about" className="btn btn-secondary">Learn More</Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="image-placeholder">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path fill="#6E8EFB" d="M45.7,-76.9C58.9,-69.2,69.3,-56.3,76.4,-42.1C83.4,-27.9,87.2,-13.9,86.1,-0.6C85,12.6,79,25.3,71.5,37.1C64,48.9,55,59.9,43.1,67.8C31.1,75.7,15.6,80.5,0.2,80.2C-15.1,79.9,-30.3,74.4,-43.2,66.2C-56.1,58,-66.8,47,-73.5,33.8C-80.2,20.5,-82.9,5,-79.8,-9.2C-76.7,-23.4,-67.8,-36.3,-56.8,-44.9C-45.8,-53.5,-32.7,-57.8,-20.2,-65.5C-7.7,-73.2,4.2,-84.3,17.9,-85.8C31.7,-87.3,47.1,-79.2,45.7,-76.9Z" transform="translate(100 100)" />
            </svg>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2>Key Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Achievement Tracking</h3>
            <p>Record and organize all your extracurricular activities and achievements in one place.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">✅</div>
            <h3>Verification System</h3>
            <p>Get your achievements verified by administrators for credibility.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Easy Access</h3>
            <p>Access your achievement portfolio anytime, anywhere on any device.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📈</div>
            <h3>Progress Analytics</h3>
            <p>Visualize your growth and progress through intuitive analytics.</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <h2>What Students Say</h2>
        <div className="testimonials-container">
          <div className="testimonial-card">
            <p>"This platform has made it so much easier to keep track of all my extracurricular activities. The verification system adds credibility to my achievements."</p>
            <div className="testimonial-author">
              <div className="author-avatar"></div>
              <div className="author-info">
                <h4>Priya Sharma</h4>
                <p>Computer Science, 3rd Year</p>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <p>"The analytics feature helps me see my progress over time. I can easily share my verified achievements with potential employers."</p>
            <div className="testimonial-author">
              <div className="author-avatar"></div>
              <div className="author-info">
                <h4>Rahul Patel</h4>
                <p>Mechanical Engineering, 4th Year</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to Showcase Your Achievements?</h2>
        <p>Join thousands of students who are documenting their journey to success.</p>
        <Link to="/register" className="btn btn-primary">Register Now</Link>
      </section>
    </div>
  );
};

export default Home;