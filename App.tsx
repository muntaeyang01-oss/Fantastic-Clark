
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { SiteProvider } from './context/SiteContext';
import LandingPage from './pages/LandingPage';
import AdminDashboard from './pages/AdminDashboard';

const App: React.FC = () => {
  return (
    <SiteProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          {/* Catch-all for simple navigation */}
          <Route path="*" element={<LandingPage />} />
        </Routes>
      </HashRouter>
    </SiteProvider>
  );
};

export default App;
