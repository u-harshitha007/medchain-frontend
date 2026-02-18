import React from 'react';
import './DashboardPages.css';

export default function RecordsPage({ records = [] }) {
    return (
        <div className="page-records">
            <div className="page-title-section">
                <h1 className="page-title">Medical Records</h1>
                <p className="page-desc">All blockchain-verified healthcare documents</p>
            </div>

            {records.length === 0 ? (
                <div className="empty-card">
                    <span className="empty-icon-lg">📋</span>
                    <h3>No Records Found</h3>
                    <p>Upload your first medical record to get started with blockchain-secured storage.</p>
                </div>
            ) : (
                <div className="records-table-wrapper">
                    <table className="records-table">
                        <thead>
                            <tr>
                                <th>File Name</th>
                                <th>Type</th>
                                <th>Hash</th>
                                <th>Status</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {records.map((record, i) => (
                                <tr key={i}>
                                    <td>
                                        <div className="file-cell">
                                            <span className="file-icon">📄</span>
                                            <span className="file-name">{record.fileName}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <span className="type-badge">{record.fileType || 'Document'}</span>
                                    </td>
                                    <td>
                                        <span className="hash-text" title={record.hash}>
                                            {record.hash?.slice(0, 10)}...{record.hash?.slice(-6)}
                                        </span>
                                    </td>
                                    <td>
                                        <span className={`status-badge ${record.encrypted ? 'encrypted' : 'pending'}`}>
                                            {record.encrypted ? '🔒 Encrypted' : '⏳ Pending'}
                                        </span>
                                    </td>
                                    <td className="date-cell">{record.timestamp}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
