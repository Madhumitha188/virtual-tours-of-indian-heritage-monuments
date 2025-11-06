import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import './AdminProfile.css';

const AdminProfile = () => {
  const [profileData, setProfileData] = useState({
    fullName: '',
    email: '',
    phone: '',
    bio: ''
  });

  const [activeTab, setActiveTab] = useState('personal');
  const [sessions, setSessions] = useState([]);
  const [activityLog, setActivityLog] = useState([]);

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
    loadProfileData();
    loadSessions();
    loadActivityLog();
  }, []);

  const loadProfileData = () => {
    const stored = JSON.parse(localStorage.getItem('adminProfile') || '{}');
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    setProfileData({
      fullName: stored.fullName || currentUser.name || 'Admin User',
      email: stored.email || currentUser.email || 'admin@heritage.com',
      phone: stored.phone || '+91 9876543210',
      bio: stored.bio || 'System administrator managing heritage monuments platform.'
    });
  };

  const loadSessions = () => {
    setSessions([
      { id: 1, device: 'Windows PC', location: 'New Delhi, India', lastActive: 'Active now', current: true },
      { id: 2, device: 'Android Phone', location: 'Mumbai, India', lastActive: '2 days ago', current: false }
    ]);
  };

  const loadActivityLog = () => {
    setActivityLog([
      { id: 1, type: 'login', action: 'Logged in successfully', time: '2 hours ago', icon: 'fa-sign-in-alt' },
      { id: 2, type: 'moderation', action: 'Reviewed answer submission', time: '3 hours ago', icon: 'fa-check-circle' },
      { id: 3, type: 'settings', action: 'Updated notification preferences', time: '1 day ago', icon: 'fa-cog' },
      { id: 4, type: 'system', action: 'Generated monthly report', time: '2 days ago', icon: 'fa-file-alt' }
    ]);
  };

  const openTab = (tabName) => {
    setActiveTab(tabName);
  };

  const handlePersonalFormSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('adminProfile', JSON.stringify(profileData));
    alert('Profile updated successfully!');
  };

  const handlePasswordFormSubmit = (e) => {
    e.preventDefault();
    const newPassword = e.target.newPassword.value;
    const confirmPassword = e.target.confirmPassword.value;

    if (newPassword !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    alert('Password updated successfully!');
    e.target.reset();
  };

  const resetForm = () => {
    loadProfileData();
  };

  const savePreferences = () => {
    alert('Preferences saved successfully!');
  };

  const filterActivity = () => {
    // Filter logic would go here
  };

  const revokeSession = (sessionId) => {
    if (window.confirm('Are you sure you want to revoke this session?')) {
      setSessions(sessions.filter(s => s.id !== sessionId));
    }
  };

  return (
    <div className="admin-container">
      <Sidebar 
        userType={{
          name: 'Admin Panel',
          subtitle: 'Profile Management',
          icon: <i className="fas fa-cogs"></i>
        }}
        menuItems={menuItems}
      />

      <main className="main-content">
        <header className="content-header">
          <h1>My Profile</h1>
          <div className="header-actions">
            <button className="btn-secondary">Export My Data</button>
            <button className="btn-danger">Delete Account</button>
          </div>
        </header>

        <div className="profile-container">
          <div className="profile-sidebar">
            <div className="profile-card">
              <div className="profile-avatar">
                <div className="avatar-placeholder">{profileData.fullName.charAt(0)}</div>
                <button className="avatar-upload">📷</button>
              </div>
              <div className="profile-info">
                <h2>{profileData.fullName}</h2>
                <p className="profile-role">Administrator</p>
                <p className="profile-email">{profileData.email}</p>
                <p className="profile-joined">Member since January 2024</p>
              </div>
            </div>

            <div className="profile-stats">
              <h3>Activity Summary</h3>
              <div className="stat-item">
                <span className="stat-label">Sites Managed</span>
                <span className="stat-value">45</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Answers Reviewed</span>
                <span className="stat-value">128</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Users Managed</span>
                <span className="stat-value">1,234</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Last Active</span>
                <span className="stat-value">2 hours ago</span>
              </div>
            </div>
          </div>

          <div className="profile-content">
            <div className="tabs">
              <button className={`tab-btn ${activeTab === 'personal' ? 'active' : ''}`} onClick={() => openTab('personal')}>Personal Info</button>
              <button className={`tab-btn ${activeTab === 'security' ? 'active' : ''}`} onClick={() => openTab('security')}>Security</button>
              <button className={`tab-btn ${activeTab === 'preferences' ? 'active' : ''}`} onClick={() => openTab('preferences')}>Preferences</button>
              <button className={`tab-btn ${activeTab === 'activity' ? 'active' : ''}`} onClick={() => openTab('activity')}>Activity Log</button>
            </div>

            <div className="tab-content">
              {/* Personal Info Tab */}
              <div id="personal" className={`tab-pane ${activeTab === 'personal' ? 'active' : ''}`}>
                <form id="personalForm" className="profile-form" onSubmit={handlePersonalFormSubmit}>
                  <div className="form-group">
                    <label htmlFor="fullName">Full Name</label>
                    <input 
                      type="text" 
                      id="fullName" 
                      name="fullName" 
                      value={profileData.fullName}
                      onChange={(e) => setProfileData({...profileData, fullName: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      value={profileData.email}
                      onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="bio">Bio</label>
                    <textarea 
                      id="bio" 
                      name="bio" 
                      rows="4" 
                      placeholder="Tell us about yourself..."
                      value={profileData.bio}
                      onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                    ></textarea>
                  </div>
                  <div className="form-actions">
                    <button type="button" className="btn-secondary" onClick={resetForm}>Reset</button>
                    <button type="submit" className="btn-primary">Save Changes</button>
                  </div>
                </form>
              </div>

              {/* Security Tab */}
              <div id="security" className={`tab-pane ${activeTab === 'security' ? 'active' : ''}`}>
                <div className="security-section">
                  <h3>Change Password</h3>
                  <form id="passwordForm" className="profile-form" onSubmit={handlePasswordFormSubmit}>
                    <div className="form-group">
                      <label htmlFor="currentPassword">Current Password</label>
                      <input type="password" id="currentPassword" name="currentPassword" required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="newPassword">New Password</label>
                      <input type="password" id="newPassword" name="newPassword" required />
                      <div className="password-strength" id="passwordStrength"></div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="confirmPassword">Confirm New Password</label>
                      <input type="password" id="confirmPassword" name="confirmPassword" required />
                    </div>
                    <button type="submit" className="btn-primary">Update Password</button>
                  </form>
                </div>

                <div className="security-section">
                  <h3>Two-Factor Authentication</h3>
                  <div className="security-item">
                    <div className="security-info">
                      <h4>2FA Status</h4>
                      <p>Add an extra layer of security to your account</p>
                    </div>
                    <label className="switch">
                      <input type="checkbox" id="twoFactorToggle" />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>

                <div className="security-section">
                  <h3>Active Sessions</h3>
                  <div className="sessions-list">
                    {sessions.map(session => (
                      <div key={session.id} className="session-item">
                        <div className="session-info">
                          <h4>{session.device}</h4>
                          <p>{session.location}</p>
                          <span>{session.lastActive}</span>
                        </div>
                        {!session.current && (
                          <button className="btn-danger" onClick={() => revokeSession(session.id)}>Revoke</button>
                        )}
                        {session.current && <span className="current-badge">Current</span>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Preferences Tab */}
              <div id="preferences" className={`tab-pane ${activeTab === 'preferences' ? 'active' : ''}`}>
                <div className="preferences-section">
                  <h3>Notification Preferences</h3>
                  <div className="preference-item">
                    <label className="checkbox-label">
                      <input type="checkbox" id="notifEmail" defaultChecked />
                      <span className="checkmark"></span>
                      Email notifications
                    </label>
                  </div>
                  <div className="preference-item">
                    <label className="checkbox-label">
                      <input type="checkbox" id="notifAnswers" defaultChecked />
                      <span className="checkmark"></span>
                      New answers for review
                    </label>
                  </div>
                  <div className="preference-item">
                    <label className="checkbox-label">
                      <input type="checkbox" id="notifReports" defaultChecked />
                      <span className="checkmark"></span>
                      Reported content alerts
                    </label>
                  </div>
                  <div className="preference-item">
                    <label className="checkbox-label">
                      <input type="checkbox" id="notifSystem" />
                      <span className="checkmark"></span>
                      System maintenance alerts
                    </label>
                  </div>
                </div>

                <div className="preferences-section">
                  <h3>Display Preferences</h3>
                  <div className="form-group">
                    <label htmlFor="themeSelect">Theme</label>
                    <select id="themeSelect">
                      <option value="light">Light</option>
                      <option value="dark">Dark</option>
                      <option value="auto">Auto (System)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="resultsPerPage">Results per page</label>
                    <select id="resultsPerPage">
                      <option value="10">10</option>
                      <option value="25">25</option>
                      <option value="50">50</option>
                      <option value="100">100</option>
                    </select>
                  </div>
                </div>

                <button className="btn-primary" onClick={savePreferences}>Save Preferences</button>
              </div>

              {/* Activity Log Tab */}
              <div id="activity" className={`tab-pane ${activeTab === 'activity' ? 'active' : ''}`}>
                <div className="activity-filters">
                  <select id="activityTypeFilter" onChange={filterActivity}>
                    <option value="all">All Activities</option>
                    <option value="login">Logins</option>
                    <option value="moderation">Moderation</option>
                    <option value="settings">Settings Changes</option>
                    <option value="system">System Actions</option>
                  </select>
                  <input type="date" id="activityDateFilter" onChange={filterActivity} />
                </div>
                <div className="activity-log">
                  {activityLog.map(log => (
                    <div key={log.id} className="log-item">
                      <i className={`fas ${log.icon}`}></i>
                      <div className="log-details">
                        <p>{log.action}</p>
                        <span>{log.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminProfile;
