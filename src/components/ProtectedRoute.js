import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, role }) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn');
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

  if (!isLoggedIn || !currentUser) {
    return <Navigate to="/" replace />;
  }

  if (role && currentUser.role !== role) {
    // Redirect to user's appropriate dashboard
    const dashboards = {
      'cultural_enthusiast': '/cultural-enthusiast/home',
      'content_creator': '/content-creator/home',
      'tour_guide': '/tour-guide/home',
      'admin': '/admin/home'
    };
    return <Navigate to={dashboards[currentUser.role] || '/'} replace />;
  }

  return children;
};

export default ProtectedRoute;
