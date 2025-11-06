import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ userType, username, menuItems }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('currentUser');
      localStorage.removeItem('isLoggedIn');
      navigate('/');
    }
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="sidebar">
      <div className="sidebar-header">
        <h2>{userType.icon} {userType.name}</h2>
        <p>{userType.subtitle}</p>
      </div>
      <ul className="sidebar-nav">
        {menuItems.map((item, index) => (
          <li key={index} className={isActive(item.path) ? 'active' : ''}>
            <button onClick={() => navigate(item.path)} className="nav-link">
              <i className={item.icon}></i> {item.label}
            </button>
          </li>
        ))}
      </ul>
      <div className="sidebar-footer">
        <button className="logout-btn" onClick={handleLogout}>
          <i className="fas fa-sign-out-alt"></i> Logout
        </button>
      </div>
    </nav>
  );
};

export default Sidebar;
