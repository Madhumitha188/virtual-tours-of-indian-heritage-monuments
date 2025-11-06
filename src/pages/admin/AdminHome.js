import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import './AdminHome.css';

const AdminHome = () => {
  const [adminName, setAdminName] = useState('Loading...');
  const stats = {
    sites: 45,
    users: 1234,
    questions: 89,
    answers: 256
  };

  const menuItems = [
    { path: '/admin/home', icon: 'fas fa-home', label: 'Dashboard' },
    { path: '/admin/answers', icon: 'fas fa-inbox', label: 'Answers Inbox' },
    { path: '/admin/sites', icon: 'fas fa-landmark', label: 'Heritage Sites' },
    { path: '/admin/users', icon: 'fas fa-users', label: 'User Management' },
    { path: '/admin/discussions', icon: 'fas fa-comments', label: 'Discussions' },
    { path: '/admin/health', icon: 'fas fa-heartbeat', label: 'System Health' },
    { path: '/admin/profile', icon: 'fas fa-user', label: 'Profile' },
  ];

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    setAdminName(currentUser.name || 'Admin User');
  }, []);

  return (
    <div className="admin-container">
      <Sidebar 
        userType={{
          name: 'Admin Panel',
          subtitle: 'Indian Heritage Monuments',
          icon: <i className="fas fa-cogs"></i>
        }}
        menuItems={menuItems}
      />

      <main className="main-content">
        <header className="content-header">
          <h1>Admin Dashboard</h1>
          <div className="user-info">
            <span id="adminName">{adminName}</span>
            <span className="role-badge">Admin</span>
          </div>
        </header>

        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon">🏛️</div>
            <div className="stat-info">
              <h3>{stats.sites}</h3>
              <p>Heritage Sites</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-info">
              <h3>{stats.users.toLocaleString()}</h3>
              <p>Registered Users</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">💬</div>
            <div className="stat-info">
              <h3>{stats.questions}</h3>
              <p>Pending Questions</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h3>{stats.answers}</h3>
              <p>Approved Answers</p>
            </div>
          </div>
        </div>

        <div className="dashboard-content">
          <div className="content-section">
            <h2>Recent Activity</h2>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-icon">➕</div>
                <div className="activity-details">
                  <p><strong>New user registered:</strong> Rajesh Kumar (Cultural Enthusiast)</p>
                  <span className="activity-time">2 minutes ago</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon">❓</div>
                <div className="activity-details">
                  <p><strong>New question posted:</strong> "Best time to visit Taj Mahal?"</p>
                  <span className="activity-time">15 minutes ago</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon">✅</div>
                <div className="activity-details">
                  <p><strong>Site approved:</strong> Hampi Temple Complex</p>
                  <span className="activity-time">1 hour ago</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon">👤</div>
                <div className="activity-details">
                  <p><strong>User role updated:</strong> Priya Sharma → Content Creator</p>
                  <span className="activity-time">2 hours ago</span>
                </div>
              </div>
            </div>
          </div>

          <div className="content-section">
            <h2>Quick Actions</h2>
            <div className="quick-actions">
              <button className="action-btn">
                <span>🏛️</span>
                Add New Site
              </button>
              <button className="action-btn">
                <span>👥</span>
                Manage Users
              </button>
              <button className="action-btn">
                <span>💬</span>
                Review Answers
              </button>
              <button className="action-btn">
                <span>📝</span>
                Moderate Discussions
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminHome;
