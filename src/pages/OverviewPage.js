import React from 'react';
import './DashboardPages.css';

export default function OverviewPage({ records = [], user }) {
    const stats = [
        {
            label: 'Total Records',
            value: records.length,
            icon: '📋',
            color: '#6366f1',
        },
        {
            label: 'Encrypted',
            value: records.filter(r => r.encrypted).length,
            icon: '🔒',
            color: '#10b981',
        },
        {
            label: 'Shared',
            value: records.filter(r => r.sharedWith?.length > 0).length,
            icon: '🔗',
            color: '#f59e0b',
        },
        {
            label: 'Pending',
            value: records.filter(r => r.status === 'pending').length,
            icon: '⏳',
            color: '#8b5cf6',
        },
    ];

    return (
        <div className="page-overview">
            <div className="page-title-section">
                <h1 className="page-title">Dashboard Overview</h1>
                <p className="page-desc">Real-time blockchain health record analytics</p>
            </div>

            <div className="stats-grid">
                {stats.map((stat, i) => (
                    <div className="stat-card" key={i} style={{ '--stat-color': stat.color }}>
                        <div className="stat-icon">{stat.icon}</div>
                        <div className="stat-info">
                            <span className="stat-value">{stat.value}</span>
                            <span className="stat-label">{stat.label}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="overview-grid">
                <div className="overview-card">
                    <h3 className="card-title">Recent Activity</h3>
                    {records.length === 0 ? (
                        <div className="empty-state">
                            <span className="empty-icon">📭</span>
                            <p>No records yet. Upload your first medical record.</p>
                        </div>
                    ) : (
                        <div className="activity-list">
                            {records.slice(-5).reverse().map((record, i) => (
                                <div className="activity-item" key={i}>
                                    <div className="activity-dot" style={{ background: record.encrypted ? '#10b981' : '#f59e0b' }}></div>
                                    <div className="activity-info">
                                        <span className="activity-name">{record.fileName}</span>
                                        <span className="activity-time">{record.timestamp}</span>
                                    </div>
                                    <span className="activity-badge">{record.encrypted ? 'Encrypted' : 'Processing'}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="overview-card">
                    <h3 className="card-title">Blockchain Info</h3>
                    <div className="info-rows">
                        <div className="info-row">
                            <span className="info-label">Network</span>
                            <span className="info-value">Ethereum (Mock)</span>
                        </div>
                        <div className="info-row">
                            <span className="info-label">Chain ID</span>
                            <span className="info-value">0x1</span>
                        </div>
                        <div className="info-row">
                            <span className="info-label">Wallet</span>
                            <span className="info-value mono">
                                {user?.address?.slice(0, 10)}...{user?.address?.slice(-6)}
                            </span>
                        </div>
                        <div className="info-row">
                            <span className="info-label">Role</span>
                            <span className="info-value capitalize">{user?.role}</span>
                        </div>
                        <div className="info-row">
                            <span className="info-label">App ID</span>
                            <span className="info-value mono">MOCK_1002</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
