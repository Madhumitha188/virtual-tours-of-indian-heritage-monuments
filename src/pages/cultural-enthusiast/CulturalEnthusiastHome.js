import React from 'react';
import Sidebar from '../../components/Sidebar';
import './CulturalEnthusiastHome.css';

const CulturalEnthusiastHome = () => {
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
          <h1>Discover Cultural Heritage</h1>
          <div className="user-info">
            <div className="user-avatar">
              <i className="fas fa-user"></i>
            </div>
            <span>Welcome, Explorer!</span>
          </div>
        </header>

        <section className="hero">
          <div className="hero-content">
            <h2>Discover the World's Cultural Treasures</h2>
            <p>Explore ancient monuments, UNESCO sites, and cultural heritage from around the globe</p>
            <div className="hero-search">
              <input type="text" placeholder="Search heritage sites..." />
              <button><i className="fas fa-search"></i></button>
            </div>
          </div>
        </section>

        <section className="stats-section">
          <div className="stats-grid">
            <div className="stat-card">
              <i className="fas fa-landmark"></i>
              <div className="stat-info">
                <h3>500+</h3>
                <p>Heritage Sites</p>
              </div>
            </div>
            <div className="stat-card">
              <i className="fas fa-globe-americas"></i>
              <div className="stat-info">
                <h3>60+</h3>
                <p>Countries</p>
              </div>
            </div>
            <div className="stat-card">
              <i className="fas fa-users"></i>
              <div className="stat-info">
                <h3>10,000+</h3>
                <p>Community Members</p>
              </div>
            </div>
            <div className="stat-card">
              <i className="fas fa-camera"></i>
              <div className="stat-info">
                <h3>15,000+</h3>
                <p>Photos Shared</p>
              </div>
            </div>
          </div>
        </section>

        <section className="featured-sites">
          <div className="section-header">
            <h3>Featured Heritage Sites</h3>
            <button type="button" className="view-all" onClick={() => alert('View all sites')}>View All <i className="fas fa-arrow-right"></i></button>
          </div>
          <div className="sites-grid">
            <div className="site-card">
              <div className="site-image">
                <img src="https://images.unsplash.com/photo-1564507592333-c60657eea523?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Taj Mahal" />
                <span className="site-badge">UNESCO</span>
              </div>
              <div className="site-info">
                <h4>Taj Mahal</h4>
                <p className="site-location">Agra, India</p>
                <p className="site-desc">Iconic white marble mausoleum and symbol of eternal love</p>
                <div className="site-meta">
                  <span><i className="fas fa-clock"></i> 17th Century</span>
                  <span><i className="fas fa-map-marker-alt"></i> Mughal Architecture</span>
                </div>
                <button type="button" className="btn-explore" onClick={() => alert('Explore Taj Mahal')}>Explore</button>
              </div>
            </div>

            <div className="site-card">
              <div className="site-image">
                <img src="https://images.unsplash.com/photo-1520583457224-aee11bad5112?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Machu Picchu" />
                <span className="site-badge">UNESCO</span>
              </div>
              <div className="site-info">
                <h4>Machu Picchu</h4>
                <p className="site-location">Peru</p>
                <p className="site-desc">Ancient Incan citadel nestled in the Andes Mountains</p>
                <div className="site-meta">
                  <span><i className="fas fa-clock"></i> 15th Century</span>
                  <span><i className="fas fa-map-marker-alt"></i> Incan Architecture</span>
                </div>
                <button type="button" className="btn-explore" onClick={() => alert('Explore Machu Picchu')}>Explore</button>
              </div>
            </div>

            <div className="site-card">
              <div className="site-image">
                <img src="https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Eiffel Tower" />
                <span className="site-badge">UNESCO</span>
              </div>
              <div className="site-info">
                <h4>Eiffel Tower</h4>
                <p className="site-location">Paris, France</p>
                <p className="site-desc">Iconic iron lattice tower and symbol of France</p>
                <div className="site-meta">
                  <span><i className="fas fa-clock"></i> 1889</span>
                  <span><i className="fas fa-map-marker-alt"></i> Industrial Architecture</span>
                </div>
                <button type="button" className="btn-explore" onClick={() => alert('Explore Eiffel Tower')}>Explore</button>
              </div>
            </div>
          </div>
        </section>

        <section className="categories">
          <div className="section-header">
            <h3>Explore by Category</h3>
          </div>
          <div className="categories-grid">
            <div className="category-card">
              <i className="fas fa-place-of-worship"></i>
              <h4>Temples</h4>
              <p>Ancient religious structures</p>
              <span className="count">128 Sites</span>
            </div>
            <div className="category-card">
              <i className="fas fa-fort-awesome"></i>
              <h4>Forts</h4>
              <p>Historical military architecture</p>
              <span className="count">76 Sites</span>
            </div>
            <div className="category-card">
              <i className="fas fa-landmark"></i>
              <h4>Monuments</h4>
              <p>Iconic cultural landmarks</p>
              <span className="count">94 Sites</span>
            </div>
            <div className="category-card">
              <i className="fas fa-archway"></i>
              <h4>Archaeological Sites</h4>
              <p>Ancient ruins and excavations</p>
              <span className="count">63 Sites</span>
            </div>
          </div>
        </section>

        <section className="virtual-tours-preview">
          <div className="section-header">
            <h3>Virtual Reality Tours</h3>
            <button type="button" className="view-all" onClick={() => alert('View all tours')}>View All <i className="fas fa-arrow-right"></i></button>
          </div>
          <div className="tours-grid">
            <div className="tour-card">
              <div className="tour-image">
                <img src="https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Roman Colosseum" />
                <div className="tour-overlay">
                  <i className="fas fa-vr-cardboard"></i>
                  <span>VR Ready</span>
                </div>
              </div>
              <div className="tour-info">
                <h4>Roman Colosseum</h4>
                <p>Step into ancient Rome with our immersive VR experience</p>
                <div className="tour-stats">
                  <span><i className="fas fa-clock"></i> 45 min</span>
                  <span><i className="fas fa-users"></i> 3D Tour</span>
                </div>
              </div>
            </div>

            <div className="tour-card">
              <div className="tour-image">
                <img src="https://images.unsplash.com/photo-1539650116574-75c0c6d73f7c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Great Wall of China" />
                <div className="tour-overlay">
                  <i className="fas fa-vr-cardboard"></i>
                  <span>VR Ready</span>
                </div>
              </div>
              <div className="tour-info">
                <h4>Great Wall of China</h4>
                <p>Walk along the ancient wonder from anywhere in the world</p>
                <div className="tour-stats">
                  <span><i className="fas fa-clock"></i> 60 min</span>
                  <span><i className="fas fa-users"></i> Guided Tour</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="community">
          <div className="community-content">
            <h3>Join Our Community</h3>
            <p>Share your experiences, photos, and knowledge with fellow enthusiasts</p>
            <button type="button" className="btn-community" onClick={() => alert('Join discussion')}>Join Discussion</button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default CulturalEnthusiastHome;
