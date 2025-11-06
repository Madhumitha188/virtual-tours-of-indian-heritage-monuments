import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AdminHome from './pages/admin/AdminHome';
import AdminProfile from './pages/admin/AdminProfile';
import ContentCreatorHome from './pages/content-creator/ContentCreatorHome';
import CulturalEnthusiastHome from './pages/cultural-enthusiast/CulturalEnthusiastHome';
import CulturalEnthusiastAbout from './pages/cultural-enthusiast/CulturalEnthusiastAbout';
import TourGuideHome from './pages/tour-guide/TourGuideHome';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        
        {/* Convenience redirects for base role paths */}
        <Route path="/cultural-enthusiast" element={<Navigate to="/cultural-enthusiast/home" replace />} />
        <Route path="/content-creator" element={<Navigate to="/content-creator/home" replace />} />
        <Route path="/tour-guide" element={<Navigate to="/tour-guide/home" replace />} />
        <Route path="/admin" element={<Navigate to="/admin/home" replace />} />
        
        {/* Admin Routes */}
        <Route path="/admin/home" element={
          <ProtectedRoute role="admin">
            <AdminHome />
          </ProtectedRoute>
        } />
        <Route path="/admin/profile" element={
          <ProtectedRoute role="admin">
            <AdminProfile />
          </ProtectedRoute>
        } />
        
        {/* Content Creator Routes */}
        <Route path="/content-creator/home" element={
          <ProtectedRoute role="content_creator">
            <ContentCreatorHome />
          </ProtectedRoute>
        } />
        
        {/* Cultural Enthusiast Routes */}
        <Route path="/cultural-enthusiast/home" element={
          <ProtectedRoute role="cultural_enthusiast">
            <CulturalEnthusiastHome />
          </ProtectedRoute>
        } />
        <Route path="/cultural-enthusiast/about" element={
          <ProtectedRoute role="cultural_enthusiast">
            <CulturalEnthusiastAbout />
          </ProtectedRoute>
        } />
        
        {/* Tour Guide Routes */}
        <Route path="/tour-guide/home" element={
          <ProtectedRoute role="tour_guide">
            <TourGuideHome />
          </ProtectedRoute>
        } />
        
        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
