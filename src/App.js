import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import CosmicWalletApp from './cosmic_wallet/app';
import DashboardLayout from './components/DashboardLayout';
import AccessPage from './pages/AccessPage';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            isLoggedIn ? <Navigate to="/dashboard" /> : <CosmicWalletApp onLogin={handleLogin} />
          }
        />
        <Route
          path="/dashboard"
          element={
            isLoggedIn ? <DashboardLayout user={user} onLogout={handleLogout} /> : <Navigate to="/" />
          }
        >
          <Route index element={<div>Dashboard Overview (WIP)</div>} />
          <Route path="access" element={<AccessPage user={user} />} />
          {/* Fallback for dashboard */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;