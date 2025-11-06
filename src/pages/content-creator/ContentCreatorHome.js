import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import './ContentCreatorHome.css';

const ContentCreatorHome = () => {
  const [username, setUsername] = useState('Content Creator Dashboard');

  const menuItems = [
    { path: '/content-creator/home', icon: 'fas fa-home', label: 'Home' },
    { path: '/content-creator/upload', icon: 'fas fa-upload', label: 'Upload Content' },
    { path: '/content-creator/tours', icon: 'fas fa-vr-cardboard', label: 'Virtual Tours' },
    { path: '/content-creator/multimedia', icon: 'fas fa-photo-video', label: 'Multimedia Resources' },
    { path: '/content-creator/profile', icon: 'fas fa-user-circle', label: 'Profile' },
  ];

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (currentUser.name) {
      setUsername(currentUser.name);
    }
  }, []);

  return (
    <div className="app-container">
      <Sidebar 
        userType={{
          name: 'Content Creator',
          subtitle: 'Create & Share',
          icon: <i className="fas fa-pencil-alt"></i>
        }}
        menuItems={menuItems}
      />

      <main className="main-content">
        <header className="content-header">
          <div className="header-content">
            <h1>Welcome, Content Creator</h1>
            <p>Upload educational content, images, videos, and prepare virtual tours.</p>
          </div>
          <div className="user-info">
            <div className="user-avatar">
              <i className="fas fa-user-edit"></i>
            </div>
            <span id="username">{username}</span>
          </div>
        </header>

        <section className="hero-section">
          <div className="hero-content">
            <div className="hero-text">
              <h2>Create Authentic Cultural Content</h2>
              <p>Share knowledge about monuments, heritage, and traditions through engaging media.</p>
              <div className="hero-actions">
                <button className="btn-primary btn-large">
                  <i className="fas fa-upload"></i> Upload New Content
                </button>
                <button className="btn-secondary">
                  <i className="fas fa-vr-cardboard"></i> Prepare Virtual Tour
                </button>
              </div>
            </div>
            <div className="hero-visual">
              <i className="fas fa-globe fa-6x"></i>
            </div>
          </div>
        </section>

        <section className="quick-access">
          <h2>Quick Actions</h2>
          <div className="access-grid">
            <div className="access-card">
              <div className="access-icon">
                <i className="fas fa-file-upload"></i>
              </div>
              <h3>Upload Content</h3>
              <p>Add images, videos, or text resources</p>
              <span className="access-badge">New</span>
            </div>
            <div className="access-card">
              <div className="access-icon">
                <i className="fas fa-vr-cardboard"></i>
              </div>
              <h3>Virtual Tours</h3>
              <p>Create or update 360° tour experiences</p>
              <span className="access-badge">Ongoing</span>
            </div>
            <div className="access-card">
              <div className="access-icon">
                <i className="fas fa-photo-video"></i>
              </div>
              <h3>Multimedia Library</h3>
              <p>Manage uploaded images, videos, AR/VR assets</p>
              <span className="access-badge">Library</span>
            </div>
          </div>
        </section>

        <section className="recent-activity">
          <h2>Recent Submissions</h2>
          <div className="activity-timeline">
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="activity-icon">
                  <i className="fas fa-image"></i>
                </div>
                <div className="activity-details">
                  <h4>Uploaded Image: Taj Mahal</h4>
                  <p>Added high-res images for the virtual tour</p>
                  <span className="activity-time">2 hours ago</span>
                </div>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="activity-icon">
                  <i className="fas fa-video"></i>
                </div>
                <div className="activity-details">
                  <h4>Uploaded Video: Jaipur Fort Tour</h4>
                  <p>360° video ready for virtual tour</p>
                  <span className="activity-time">1 day ago</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="insights-section">
          <h2>Content Insights</h2>
          <div className="insights-grid">
            <div className="insight-card">
              <i className="fas fa-eye"></i>
              <div className="insight-info">
                <span className="insight-number">1,200</span>
                <span className="insight-label">Views This Week</span>
              </div>
            </div>
            <div className="insight-card">
              <i className="fas fa-thumbs-up"></i>
              <div className="insight-info">
                <span className="insight-number">320</span>
                <span className="insight-label">Likes</span>
              </div>
            </div>
            <div className="insight-card">
              <i className="fas fa-comments"></i>
              <div className="insight-info">
                <span className="insight-number">45</span>
                <span className="insight-label">Feedbacks</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ContentCreatorHome;
