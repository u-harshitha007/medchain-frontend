import React, { useState, useRef } from 'react';
import { mockEncrypt } from '../mocks/mockEncrypt';
import { mockHash } from '../mocks/mockHash';
import './DashboardPages.css';

export default function UploadPage({ onRecordAdded }) {
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [result, setResult] = useState(null);
    const [dragOver, setDragOver] = useState(false);
    const fileRef = useRef(null);

    const handleFileSelect = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            setResult(null);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        const file = e.dataTransfer.files?.[0];
        if (file) {
            setSelectedFile(file);
            setResult(null);
        }
    };

    const handleUpload = async () => {
        if (!selectedFile) return;
        setUploading(true);
        setResult(null);

        try {
            // Step 1: Encrypt
            const encrypted = await mockEncrypt(selectedFile);

            // Step 2: Hash
            const hash = mockHash(selectedFile.name + encrypted.encryptedData);

            // Step 3: Build record
            const record = {
                fileName: selectedFile.name,
                fileType: selectedFile.type || 'application/octet-stream',
                fileSize: selectedFile.size,
                hash: hash,
                encryptedData: encrypted.encryptedData,
                algorithm: encrypted.algorithm,
                iv: encrypted.iv,
                encrypted: true,
                status: 'verified',
                sharedWith: [],
                timestamp: new Date().toLocaleString(),
            };

            // Step 4: Display result and store
            setResult(record);
            onRecordAdded(record);
            setSelectedFile(null);
            if (fileRef.current) fileRef.current.value = '';
        } catch (err) {
            setResult({ error: 'Upload failed. Please try again.' });
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="page-upload">
            <div className="page-title-section">
                <h1 className="page-title">Upload Medical Record</h1>
                <p className="page-desc">Encrypt and store records on the blockchain</p>
            </div>

            <div className="upload-grid">
                <div className="upload-card">
                    {/* Drop Zone */}
                    <div
                        className={`drop-zone ${dragOver ? 'drag-over' : ''} ${selectedFile ? 'has-file' : ''}`}
                        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                        onDragLeave={() => setDragOver(false)}
                        onDrop={handleDrop}
                        onClick={() => fileRef.current?.click()}
                    >
                        <input
                            ref={fileRef}
                            type="file"
                            onChange={handleFileSelect}
                            style={{ display: 'none' }}
                            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.txt,.csv"
                        />
                        {selectedFile ? (
                            <div className="file-preview">
                                <span className="file-preview-icon">📄</span>
                                <span className="file-preview-name">{selectedFile.name}</span>
                                <span className="file-preview-size">
                                    {(selectedFile.size / 1024).toFixed(1)} KB
                                </span>
                            </div>
                        ) : (
                            <div className="drop-content">
                                <span className="drop-icon">
                                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                                        <path d="M42 30v6a4 4 0 01-4 4H10a4 4 0 01-4-4v-6M34 16L24 6 14 16M24 6v28"
                                            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </span>
                                <p className="drop-text">Drag & drop your file here</p>
                                <p className="drop-hint">or click to browse</p>
                                <p className="drop-formats">PDF, JPG, PNG, DOC, TXT, CSV</p>
                            </div>
                        )}
                    </div>

                    <button
                        className={`upload-btn ${selectedFile ? 'ready' : ''} ${uploading ? 'uploading' : ''}`}
                        onClick={handleUpload}
                        disabled={!selectedFile || uploading}
                    >
                        {uploading ? (
                            <>
                                <span className="spinner"></span>
                                Encrypting & Hashing...
                            </>
                        ) : (
                            <>
                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                    <path d="M15.75 11.25v3a1.5 1.5 0 01-1.5 1.5H3.75a1.5 1.5 0 01-1.5-1.5v-3M12.75 6L9 2.25 5.25 6M9 2.25v9.75"
                                        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                Encrypt & Upload to Blockchain
                            </>
                        )}
                    </button>

                    {/* Workflow Steps */}
                    <div className="workflow-steps">
                        <div className={`wf-step ${uploading || result ? 'done' : ''}`}>
                            <span className="wf-num">1</span>
                            <span className="wf-label">File Selected</span>
                        </div>
                        <div className="wf-line"></div>
                        <div className={`wf-step ${uploading || result ? 'done' : ''}`}>
                            <span className="wf-num">2</span>
                            <span className="wf-label">Encrypt (AES-256)</span>
                        </div>
                        <div className="wf-line"></div>
                        <div className={`wf-step ${result && !result.error ? 'done' : ''}`}>
                            <span className="wf-num">3</span>
                            <span className="wf-label">Hash (Blockchain)</span>
                        </div>
                        <div className="wf-line"></div>
                        <div className={`wf-step ${result && !result.error ? 'done' : ''}`}>
                            <span className="wf-num">4</span>
                            <span className="wf-label">Stored</span>
                        </div>
                    </div>
                </div>

                {/* Result Panel */}
                {result && !result.error && (
                    <div className="result-card">
                        <div className="result-header">
                            <span className="result-check">✅</span>
                            <h3>Record Secured on Blockchain</h3>
                        </div>
                        <div className="result-rows">
                            <div className="result-row">
                                <span className="result-label">File</span>
                                <span className="result-value">{result.fileName}</span>
                            </div>
                            <div className="result-row">
                                <span className="result-label">Algorithm</span>
                                <span className="result-value">{result.algorithm}</span>
                            </div>
                            <div className="result-row">
                                <span className="result-label">IV</span>
                                <span className="result-value mono">{result.iv}</span>
                            </div>
                            <div className="result-row full">
                                <span className="result-label">Blockchain Hash</span>
                                <span className="result-value mono hash-display">{result.hash}</span>
                            </div>
                            <div className="result-row">
                                <span className="result-label">Timestamp</span>
                                <span className="result-value">{result.timestamp}</span>
                            </div>
                        </div>
                    </div>
                )}

                {result?.error && (
                    <div className="error-card">
                        <span>❌</span> {result.error}
                    </div>
                )}
            </div>
        </div>
    );
}
