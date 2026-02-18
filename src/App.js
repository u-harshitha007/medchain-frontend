import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardLayout from './components/DashboardLayout';
import OverviewPage from './pages/OverviewPage';
import RecordsPage from './pages/RecordsPage';
import UploadPage from './pages/UploadPage';
import AccessPage from './pages/AccessPage';
import TeamPage from './pages/TeamPage';

export default function App() {
  const [user, setUser] = useState(null);
  const [records, setRecords] = useState([]);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setRecords([]);
  };

  const handleRecordAdded = (record) => {
    setRecords((prev) => [...prev, record]);
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/dashboard"
          element={<DashboardLayout user={user} onLogout={handleLogout} />}
        >
          <Route index element={<OverviewPage records={records} user={user} />} />
          <Route path="records" element={<RecordsPage records={records} />} />
          <Route
            path="upload"
            element={<UploadPage onRecordAdded={handleRecordAdded} />}
          />
          <Route path="access" element={<AccessPage records={records} />} />
          <Route path="team" element={<TeamPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}