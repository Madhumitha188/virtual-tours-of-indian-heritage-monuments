import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import './TourGuideHome.css';

const TourGuideHome = () => {
  const [username, setUsername] = useState('Guide Dashboard');

  const menuItems = [
    { path: '/tour-guide/home', icon: 'fas fa-home', label: 'Home' },
    { path: '/tour-guide/manage', icon: 'fas fa-vr-cardboard', label: 'Manage Tours' },
    { path: '/tour-guide/qa', icon: 'fas fa-comments', label: 'Q&A Chat' },
    { path: '/tour-guide/tips', icon: 'fas fa-lightbulb', label: 'Share Tips' },
    { path: '/tour-guide/storytelling', icon: 'fas fa-book', label: 'Storytelling' },
    { path: '/tour-guide/profile', icon: 'fas fa-user-circle', label: 'Profile' },
  ];

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (currentUser.name) {
      setUsername(currentUser.name);
    }
  }, []);

  const startTour = () => {
    alert('Starting new tour...');
  };

  const checkQuestions = () => {
    alert('Opening Q&A section...');
  };

  const joinEvent = (eventId) => {
    alert(`Joining event: ${eventId}`);
  };

  const subscribeNewsletter = () => {
    alert('Thank you for subscribing!');
  };

  return (
    <div className="app-container">
      <Sidebar 
        userType={{
          name: 'Tour Guide',
          subtitle: 'Lead & Inspire',
          icon: <i className="fas fa-map-signs"></i>
        }}
        menuItems={menuItems}
      />

      <main className="main-content">
        <header className="content-header">
          <div className="header-content">
            <h1>Welcome, Tour Guide</h1>
            <p>Manage virtual tours, answer questions, and share cultural wisdom</p>
          </div>
          <div className="user-info">
            <div className="user-avatar">
              <i className="fas fa-user-tie"></i>
            </div>
            <span id="username">{username}</span>
          </div>
        </header>

        <section className="hero-section">
          <div className="hero-content">
            <div className="hero-text">
              <h2>Lead Inspiring Journeys</h2>
              <p>Engage with travelers, conduct virtual tours, and bring cultural heritage to life through stories and interaction.</p>
              <div className="hero-stats">
                <div className="stat">
                  <span className="stat-number">250+</span>
                  <span className="stat-label">Tours Hosted</span>
                </div>
                <div className="stat">
                  <span className="stat-number">1,500+</span>
                  <span className="stat-label">Questions Answered</span>
                </div>
                <div className="stat">
                  <span className="stat-number">100%</span>
                  <span className="stat-label">Satisfaction</span>
                </div>
              </div>
              <div className="hero-actions">
                <button className="btn-primary btn-large" onClick={startTour}>
                  <i className="fas fa-play"></i> Start New Tour
                </button>
                <button className="btn-secondary" onClick={checkQuestions}>
                  <i className="fas fa-question-circle"></i> Answer Questions
                </button>
              </div>
            </div>
            <div className="hero-visual">
              <div className="world-map">
                <i className="fas fa-globe"></i>
              </div>
            </div>
          </div>
        </section>

        <section className="quick-access">
          <h2>Quick Access</h2>
          <div className="access-grid">
            <div className="access-card">
              <div className="access-icon">
                <i className="fas fa-vr-cardboard"></i>
              </div>
              <h3>Manage Tours</h3>
              <p>Schedule & host virtual tours</p>
              <span className="access-badge">Live</span>
            </div>
            <div className="access-card">
              <div className="access-icon">
                <i className="fas fa-comments"></i>
              </div>
              <h3>Q&A Chat</h3>
              <p>Engage with travelers</p>
              <span className="access-badge">Active</span>
            </div>
            <div className="access-card">
              <div className="access-icon">
                <i className="fas fa-lightbulb"></i>
              </div>
              <h3>Travel Tips</h3>
              <p>Share advice & guidance</p>
              <span className="access-badge">New</span>
            </div>
            <div className="access-card">
              <div className="access-icon">
                <i className="fas fa-book-open"></i>
              </div>
              <h3>Storytelling</h3>
              <p>Folklore & history</p>
              <span className="access-badge">Popular</span>
            </div>
          </div>
        </section>

        <section className="recent-activity">
          <h2>Recent Activity</h2>
          <div className="activity-timeline">
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="activity-icon">
                  <i className="fas fa-video"></i>
                </div>
                <div className="activity-details">
                  <h4>Hosted Taj Mahal Tour</h4>
                  <p>Guided 120 participants through a live virtual experience</p>
                  <span className="activity-time">3 hours ago</span>
                </div>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="activity-icon">
                  <i className="fas fa-comment-dots"></i>
                </div>
                <div className="activity-details">
                  <h4>Answered Questions</h4>
                  <p>Explained the history of Ajanta Caves</p>
                  <span className="activity-time">1 day ago</span>
                </div>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="activity-icon">
                  <i className="fas fa-lightbulb"></i>
                </div>
                <div className="activity-details">
                  <h4>Shared Travel Tip</h4>
                  <p>Best visiting hours for Red Fort</p>
                  <span className="activity-time">2 days ago</span>
                </div>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="activity-icon">
                  <i className="fas fa-book-open"></i>
                </div>
                <div className="activity-details">
                  <h4>Storytelling Session</h4>
                  <p>Narrated the legend of Konark Sun Temple</p>
                  <span className="activity-time">3 days ago</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="upcoming-events">
          <h2>Upcoming Tours</h2>
          <div className="events-list">
            <div className="event-card">
              <div className="event-date">
                <span className="date-day">25</span>
                <span className="date-month">SEP</span>
              </div>
              <div className="event-details">
                <h3>Live Tour: Khajuraho Temples</h3>
                <p>Interactive guided exploration of the UNESCO site</p>
                <div className="event-meta">
                  <span><i className="fas fa-clock"></i> 5:00 PM IST</span>
                  <span><i className="fas fa-users"></i> 89 registered</span>
                </div>
              </div>
              <button className="btn-primary" onClick={() => joinEvent('khajuraho-tour')}>
                Host Now
              </button>
            </div>
            <div className="event-card">
              <div className="event-date">
                <span className="date-day">30</span>
                <span className="date-month">SEP</span>
              </div>
              <div className="event-details">
                <h3>Q&A: Indian Monuments</h3>
                <p>Answer traveler questions about India's heritage</p>
                <div className="event-meta">
                  <span><i className="fas fa-clock"></i> 6:00 PM IST</span>
                  <span><i className="fas fa-users"></i> 54 registered</span>
                </div>
              </div>
              <button className="btn-primary" onClick={() => joinEvent('indian-qa')}>
                Join Session
              </button>
            </div>
          </div>
        </section>

        <section className="newsletter-section">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h2>Stay Connected</h2>
              <p>Get updates about your upcoming tours, traveler questions, and cultural highlights.</p>
            </div>
            <div className="newsletter-form">
              <input type="email" placeholder="Enter your email address" className="email-input" />
              <button className="btn-primary" onClick={subscribeNewsletter}>
                <i className="fas fa-paper-plane"></i> Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default TourGuideHome;
