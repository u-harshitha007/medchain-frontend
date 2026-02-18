import React, { useState } from 'react';
import { mockWallet } from '../mocks/mockWallet';
import appConfig from '../config/appConfig';
import './LoginPage.css';

const ROLES = [
    { id: 'patient', label: 'Patient', icon: '🏥', desc: 'View & manage your records' },
    { id: 'doctor', label: 'Doctor', icon: '🩺', desc: 'Access patient records' },
    { id: 'admin', label: 'Admin', icon: '⚙️', desc: 'System administration' },
];

export default function LoginPage({ onLogin }) {
    const [walletAddress, setWalletAddress] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [selectedRole, setSelectedRole] = useState(null);
    const [step, setStep] = useState('connect'); // 'connect' | 'role' | 'entering'

    const handleConnect = async () => {
        setLoading(true);
        setError(null);
        try {
            const wallet = await mockWallet();
            setWalletAddress(wallet.address);
            setStep('role');
        } catch (err) {
            setError('Failed to connect wallet. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleRoleSelect = (role) => {
        setSelectedRole(role);
    };

    const handleEnter = () => {
        if (!selectedRole) return;
        setStep('entering');
        setTimeout(() => {
            onLogin({ address: walletAddress, role: selectedRole });
        }, 600);
    };

    return (
        <div className={`login-page ${step === 'entering' ? 'fade-out' : ''}`}>
            {/* Gradient background blobs */}
            <div className="login-bg">
                <div className="bg-blob blob-1"></div>
                <div className="bg-blob blob-2"></div>
                <div className="bg-blob blob-3"></div>
            </div>

            <div className="login-container">
                {/* Logo / Brand */}
                <div className="login-brand">
                    <div className="brand-icon">
                        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="2" y="2" width="36" height="36" rx="10" stroke="url(#grad)" strokeWidth="2.5" />
                            <path d="M13 20h14M20 13v14M14 14l12 12M26 14L14 26" stroke="url(#grad)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
                            <circle cx="20" cy="20" r="4" fill="url(#grad)" opacity="0.8" />
                            <defs>
                                <linearGradient id="grad" x1="0" y1="0" x2="40" y2="40">
                                    <stop stopColor="#818cf8" />
                                    <stop offset="1" stopColor="#6366f1" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                    <span className="brand-name">{appConfig.APP_NAME}</span>
                </div>

                {/* Glass Card */}
                <div className="login-card">
                    {step === 'connect' && (
                        <>
                            <h1 className="login-title">
                                Secure Healthcare
                                <br />
                                <span className="title-accent">on Blockchain</span>
                            </h1>
                            <p className="login-subtitle">
                                Connect your wallet to access decentralized medical records with full encryption and immutable audit trails.
                            </p>

                            {error && (
                                <div className="login-error">
                                    <span>⚠️</span> {error}
                                </div>
                            )}

                            <button
                                className={`connect-btn ${loading ? 'loading' : ''}`}
                                onClick={handleConnect}
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <span className="spinner"></span>
                                        Connecting...
                                    </>
                                ) : (
                                    <>
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                            <path d="M10 2L2 6v4c0 4.42 3.42 8.56 8 9.5 4.58-.94 8-5.08 8-9.5V6l-8-4z"
                                                stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                                            <path d="M7 10l2 2 4-4" stroke="currentColor" strokeWidth="1.5"
                                                strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                        Connect Wallet
                                    </>
                                )}
                            </button>

                            <p className="login-footer-text">
                                Powered by Mock Blockchain · App ID: {appConfig.APP_ID}
                            </p>
                        </>
                    )}

                    {step === 'role' && (
                        <>
                            <div className="wallet-connected">
                                <div className="wallet-dot"></div>
                                <span className="wallet-label">Connected</span>
                                <span className="wallet-addr">
                                    {walletAddress?.slice(0, 6)}...{walletAddress?.slice(-4)}
                                </span>
                            </div>

                            <h2 className="role-title">Select Your Role</h2>
                            <p className="role-subtitle">Choose how you'll interact with MedChain</p>

                            <div className="role-grid">
                                {ROLES.map((role) => (
                                    <button
                                        key={role.id}
                                        className={`role-card ${selectedRole === role.id ? 'active' : ''}`}
                                        onClick={() => handleRoleSelect(role.id)}
                                    >
                                        <span className="role-icon">{role.icon}</span>
                                        <span className="role-label">{role.label}</span>
                                        <span className="role-desc">{role.desc}</span>
                                    </button>
                                ))}
                            </div>

                            <button
                                className={`enter-btn ${selectedRole ? 'ready' : ''}`}
                                onClick={handleEnter}
                                disabled={!selectedRole}
                            >
                                Enter Dashboard
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5"
                                        strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
