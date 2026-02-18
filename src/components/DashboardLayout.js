import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import appConfig from '../config/appConfig';
import './DashboardLayout.css';

const NAV_ITEMS = [
    { path: '/dashboard', label: 'Overview', icon: '📊', exact: true },
    { path: '/dashboard/records', label: 'Medical Records', icon: '📋' },
    { path: '/dashboard/upload', label: 'Upload Record', icon: '📤' },
    { path: '/dashboard/access', label: 'Grant Access', icon: '🔐' },
    { path: '/dashboard/team', label: 'Our Team', icon: '👥' },
];

export default function DashboardLayout({ user, onLogout }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        onLogout();
        navigate('/');
    };

    return (
        <div className="dashboard-layout">
            {/* Sidebar */}
            <aside className="sidebar">
                <div className="sidebar-brand">
                    <div className="sidebar-logo">
                        <svg viewBox="0 0 32 32" fill="none">
                            <rect x="2" y="2" width="28" height="28" rx="8" stroke="url(#sg)" strokeWidth="2" />
                            <circle cx="16" cy="16" r="3" fill="url(#sg)" />
                            <defs>
                                <linearGradient id="sg" x1="0" y1="0" x2="32" y2="32">
                                    <stop stopColor="#818cf8" /><stop offset="1" stopColor="#6366f1" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                    <span className="sidebar-title">{appConfig.APP_NAME}</span>
                </div>

                <nav className="sidebar-nav">
                    {NAV_ITEMS.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.exact}
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            <span className="nav-label">{item.label}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <div className="user-info">
                        <div className="user-avatar">
                            {user?.role?.[0]?.toUpperCase() || 'U'}
                        </div>
                        <div className="user-details">
                            <span className="user-role">{user?.role}</span>
                            <span className="user-addr">
                                {user?.address?.slice(0, 6)}...{user?.address?.slice(-4)}
                            </span>
                        </div>
                    </div>
                    <button className="logout-btn" onClick={handleLogout} title="Disconnect">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                            <path d="M6.75 15.75H3.75a1.5 1.5 0 01-1.5-1.5v-10.5a1.5 1.5 0 011.5-1.5h3M12 12.75L15.75 9 12 5.25M6.75 9h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div className="header-left">
                        <h2 className="header-greeting">
                            Welcome back, <span>{user?.role}</span>
                        </h2>
                        <p className="header-sub">Blockchain-secured medical records management</p>
                    </div>
                    <div className="header-right">
                        <div className="header-status">
                            <div className="status-dot"></div>
                            <span>Network Active</span>
                        </div>
                    </div>
                </header>
                <div className="dashboard-content">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
