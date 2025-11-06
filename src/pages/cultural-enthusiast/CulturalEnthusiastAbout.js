import React from 'react';
import Sidebar from '../../components/Sidebar';
import './CulturalEnthusiastAbout.css';

const CulturalEnthusiastAbout = () => {
  const menuItems = [
    { path: '/cultural-enthusiast/home', icon: 'fas fa-home', label: 'Home' },
    { path: '/cultural-enthusiast/sites', icon: 'fas fa-landmark', label: 'Heritage Sites' },
    { path: '/cultural-enthusiast/tours', icon: 'fas fa-vr-cardboard', label: 'Virtual Tours' },
    { path: '/cultural-enthusiast/tips', icon: 'fas fa-lightbulb', label: 'Travel Tips' },
    { path: '/cultural-enthusiast/community', icon: 'fas fa-comments', label: 'Community' },
    { path: '/cultural-enthusiast/about', icon: 'fas fa-info-circle', label: 'About' },
    { path: '/cultural-enthusiast/profile', icon: 'fas fa-user', label: 'Profile' },
  ];

  return (
    <div className="app-container">
      <Sidebar 
        userType={{
          name: 'Cultural Enthusiast',
          subtitle: 'Explore World Heritage',
          icon: <i className="fas fa-monument"></i>
        }}
        menuItems={menuItems}
      />

      <main className="main-content">
        <header className="content-header">
          <h1>About Cultural Enthusiast</h1>
          <div className="user-info">
            <div className="user-avatar">
              <i className="fas fa-user"></i>
            </div>
            <span>Welcome, Explorer!</span>
          </div>
        </header>

        <section className="mission-section">
          <div className="mission-content">
            <div className="mission-text">
              <h2>Our Mission</h2>
              <p>Cultural Enthusiast is dedicated to preserving and promoting world heritage through digital innovation. We believe that cultural heritage belongs to everyone and should be accessible to all, regardless of geographical or physical limitations.</p>
              <p>Our platform brings together cultural enthusiasts, historians, archaeologists, and travelers to create a vibrant community dedicated to exploring and preserving our shared human legacy.</p>
            </div>
            <div className="mission-image">
              <img src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Cultural Heritage" />
            </div>
          </div>
        </section>

        <section className="about-stats">
          <div className="stats-grid">
            <div className="stat-item">
              <i className="fas fa-calendar-alt"></i>
              <h3>5+</h3>
              <p>Years of Service</p>
            </div>
            <div className="stat-item">
              <i className="fas fa-users"></i>
              <h3>10K+</h3>
              <p>Active Members</p>
            </div>
            <div className="stat-item">
              <i className="fas fa-globe-americas"></i>
              <h3>60+</h3>
              <p>Countries Covered</p>
            </div>
            <div className="stat-item">
              <i className="fas fa-landmark"></i>
              <h3>500+</h3>
              <p>Heritage Sites</p>
            </div>
          </div>
        </section>

        <section className="team-section">
          <h2>Our Team</h2>
          <p className="section-subtitle">Meet the passionate individuals behind Cultural Enthusiast</p>
          
          <div className="team-grid">
            <div className="team-member">
              <div className="member-image">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Dr. Sarah Chen" />
              </div>
              <div className="member-info">
                <h4>Dr. Sarah Chen</h4>
                <span className="member-role">Founder & Cultural Historian</span>
                <p>PhD in Cultural Anthropology with 15 years of experience in heritage preservation.</p>
                <div className="member-social">
                  <button type="button" onClick={() => alert('LinkedIn profile')}><i className="fab fa-linkedin"></i></button>
                  <button type="button" onClick={() => alert('Twitter profile')}><i className="fab fa-twitter"></i></button>
                </div>
              </div>
            </div>

            <div className="team-member">
              <div className="member-image">
                <img src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Maria Rodriguez" />
              </div>
              <div className="member-info">
                <h4>Maria Rodriguez</h4>
                <span className="member-role">Digital Archivist</span>
                <p>Specialist in digital preservation and 3D modeling of cultural artifacts.</p>
                <div className="member-social">
                  <button type="button" onClick={() => alert('LinkedIn profile')}><i className="fab fa-linkedin"></i></button>
                  <button type="button" onClick={() => alert('Twitter profile')}><i className="fab fa-twitter"></i></button>
                </div>
              </div>
            </div>

            <div className="team-member">
              <div className="member-image">
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="James Wilson" />
              </div>
              <div className="member-info">
                <h4>James Wilson</h4>
                <span className="member-role">VR Development Lead</span>
                <p>Expert in virtual reality technologies and immersive cultural experiences.</p>
                <div className="member-social">
                  <button type="button" onClick={() => alert('LinkedIn profile')}><i className="fab fa-linkedin"></i></button>
                  <button type="button" onClick={() => alert('Twitter profile')}><i className="fab fa-twitter"></i></button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="values-section">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <i className="fas fa-shield-alt"></i>
              <h4>Preservation</h4>
              <p>We are committed to preserving cultural heritage for future generations through digital archiving and documentation.</p>
            </div>
            <div className="value-card">
              <i className="fas fa-universal-access"></i>
              <h4>Accessibility</h4>
              <p>Making cultural heritage accessible to everyone, regardless of physical or geographical limitations.</p>
            </div>
            <div className="value-card">
              <i className="fas fa-handshake"></i>
              <h4>Collaboration</h4>
              <p>Working with local communities, experts, and institutions to ensure authentic representation.</p>
            </div>
            <div className="value-card">
              <i className="fas fa-graduation-cap"></i>
              <h4>Education</h4>
              <p>Promoting cultural understanding and education through engaging content and experiences.</p>
            </div>
          </div>
        </section>

        <section className="partners-section">
          <h2>Our Partners</h2>
          <p className="section-subtitle">Collaborating with leading cultural institutions worldwide</p>
          
          <div className="partners-grid">
            <div className="partner-logo">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/UNESCO_logo.svg/320px-UNESCO_logo.svg.png" alt="UNESCO" />
            </div>
            <div className="partner-logo">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Wikipedia_logo_%28en%29.svg/320px-Wikipedia_logo_%28en%29.svg.png" alt="Wikipedia" />
            </div>
            <div className="partner-logo">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/World_Monuments_Fund_logo.svg/320px-World_Monuments_Fund_logo.svg.png" alt="World Monuments Fund" />
            </div>
            <div className="partner-logo">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Google_Cultural_Institute_logo.svg/320px-Google_Cultural_Institute_logo.svg.png" alt="Google Cultural Institute" />
            </div>
          </div>
        </section>

        <section className="contact-section">
          <div className="contact-content">
            <div className="contact-info">
              <h2>Get In Touch</h2>
              <p>Have questions or want to collaborate? We'd love to hear from you.</p>
              
              <div className="contact-methods">
                <div className="contact-method">
                  <i className="fas fa-envelope"></i>
                  <div>
                    <h4>Email</h4>
                    <p>info@culturalenthusiast.org</p>
                  </div>
                </div>
                <div className="contact-method">
                  <i className="fas fa-phone"></i>
                  <div>
                    <h4>Phone</h4>
                    <p>+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="contact-method">
                  <i className="fas fa-map-marker-alt"></i>
                  <div>
                    <h4>Office</h4>
                    <p>123 Heritage Street, Culture City</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="contact-form">
              <form id="contactForm">
                <div className="form-group">
                  <input type="text" placeholder="Your Name" required />
                </div>
                <div className="form-group">
                  <input type="email" placeholder="Your Email" required />
                </div>
                <div className="form-group">
                  <textarea placeholder="Your Message" rows="5" required></textarea>
                </div>
                <button type="submit" className="btn-send">Send Message</button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default CulturalEnthusiastAbout;
