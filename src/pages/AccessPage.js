import React, { useState } from 'react';
import './DashboardPages.css';

export default function AccessPage({ records = [] }) {
    const [selectedRecord, setSelectedRecord] = useState('');
    const [recipientAddr, setRecipientAddr] = useState('');
    const [grants, setGrants] = useState([]);
    const [granting, setGranting] = useState(false);

    const handleGrant = async () => {
        if (!selectedRecord || !recipientAddr) return;
        setGranting(true);

        setTimeout(() => {
            const record = records.find((_, i) => i === parseInt(selectedRecord));
            setGrants(prev => [...prev, {
                fileName: record?.fileName || 'Unknown',
                recipient: recipientAddr,
                timestamp: new Date().toLocaleString(),
                txHash: '0x' + Math.random().toString(16).slice(2, 14) + '...',
            }]);
            setSelectedRecord('');
            setRecipientAddr('');
            setGranting(false);
        }, 1000);
    };

    return (
        <div className="page-access">
            <div className="page-title-section">
                <h1 className="page-title">Grant Access</h1>
                <p className="page-desc">Share encrypted records with authorized parties</p>
            </div>

            <div className="access-grid">
                <div className="access-form-card">
                    <h3 className="card-title">Grant Record Access</h3>

                    <div className="form-group">
                        <label className="form-label">Select Record</label>
                        <select
                            className="form-select"
                            value={selectedRecord}
                            onChange={(e) => setSelectedRecord(e.target.value)}
                        >
                            <option value="">Choose a record...</option>
                            {records.map((r, i) => (
                                <option key={i} value={i}>{r.fileName}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Recipient Wallet Address</label>
                        <input
                            className="form-input"
                            type="text"
                            placeholder="0x..."
                            value={recipientAddr}
                            onChange={(e) => setRecipientAddr(e.target.value)}
                        />
                    </div>

                    <button
                        className={`grant-btn ${selectedRecord && recipientAddr ? 'ready' : ''}`}
                        onClick={handleGrant}
                        disabled={!selectedRecord || !recipientAddr || granting}
                    >
                        {granting ? (
                            <>
                                <span className="spinner"></span>
                                Granting Access...
                            </>
                        ) : (
                            <>
                                🔐 Grant Access on Blockchain
                            </>
                        )}
                    </button>
                </div>

                <div className="grants-card">
                    <h3 className="card-title">Access Log</h3>
                    {grants.length === 0 ? (
                        <div className="empty-state">
                            <span className="empty-icon">🔐</span>
                            <p>No access grants yet.</p>
                        </div>
                    ) : (
                        <div className="grants-list">
                            {grants.map((g, i) => (
                                <div className="grant-item" key={i}>
                                    <div className="grant-icon">✅</div>
                                    <div className="grant-info">
                                        <span className="grant-file">{g.fileName}</span>
                                        <span className="grant-to">→ {g.recipient.slice(0, 10)}...</span>
                                        <span className="grant-time">{g.timestamp}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
