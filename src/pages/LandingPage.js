import React, { useState, useEffect } from 'react';
import ConnectWallet from '../components/ConnectWallet';
import './LandingPage.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`lp-navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="lp-nav-container">
                <div className="lp-logo">
                    <span style={{ color: '#4F46E5' }}>Med</span>Chain
                </div>
                <ConnectWallet />
            </div>
        </nav>
    );
};

const FeatureCard = ({ icon, title, description }) => (
    <div className="lp-card">
        <div className="lp-card-icon">{icon}</div>
        <h4 className="lp-card-title">{title}</h4>
        <p>{description}</p>
    </div>
);

const BenefitRow = ({ icon, title, description }) => (
    <div className="lp-benefit-row">
        <div className="lp-benefit-icon-wrapper">{icon}</div>
        <div className="lp-benefit-content">
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    </div>
);

const LandingPage = () => {
    const [activeFaq, setActiveFaq] = useState(null);

    const toggleFaq = (index) => {
        setActiveFaq(activeFaq === index ? null : index);
    };

    return (
        <div className="lp-wrapper">
            <Navbar />

            {/* Hero Section */}
            <section className="lp-section">
                <div className="lp-container lp-hero">
                    <div className="lp-hero-content">
                        <h1 className="lp-heading-hero">
                            Secure Your Health Data <br />
                            <span style={{ background: 'var(--lp-accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                On the Blockchain.
                            </span>
                        </h1>
                        <p className="lp-subtext">
                            Industry-leading security for decentralized medical records. MedChain provides a developer-grade infrastructure for managing immutable health data with complete privacy.
                        </p>
                        <div className="lp-btn-group">
                            <button className="lp-btn lp-btn-primary">Get Started Now</button>
                            <button className="lp-btn lp-btn-secondary">View Documentation</button>
                        </div>
                    </div>
                    <div className="lp-hero-visual">
                        <div className="lp-shield-glow">
                            <span className="lp-shield-icon">🛡️</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="lp-section" style={{ backgroundColor: 'rgba(255, 255, 255, 0.01)' }}>
                <div className="lp-container">
                    <div className="lp-grid-3">
                        <FeatureCard
                            icon="🔒"
                            title="End-to-End Encryption"
                            description="Your data is encrypted at the source using AES-256 for maximum security."
                        />
                        <FeatureCard
                            icon="⛓️"
                            title="Immutable Audit Trail"
                            description="Every access and update is recorded on the blockchain, creating an unalterable history."
                        />
                        <FeatureCard
                            icon="💻"
                            title="Developer-First API"
                            description="Seamlessly integrate healthcare records into your application with our robust SDK."
                        />
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="lp-section">
                <div className="lp-container">
                    <div className="lp-benefit-list">
                        <BenefitRow
                            icon="⚡"
                            title="Instant Verification"
                            description="Verify medical credentials and record authenticity in seconds with decentralized identifiers."
                        />
                        <BenefitRow
                            icon="👥"
                            title="Granular Access Control"
                            description="Share records with specific doctors or institutions using smart-contract based permissions."
                        />
                        <BenefitRow
                            icon="🌐"
                            title="Global Scalability"
                            description="MedChain architecture is designed to handle millions of records across international borders."
                        />
                    </div>
                </div>
            </section>

            {/* Demo Section */}
            <section className="lp-section">
                <div className="lp-container">
                    <div className="lp-demo-card">
                        <h2 className="lp-heading-hero" style={{ fontSize: '40px' }}>Experience the Future.</h2>
                        <p style={{ marginBottom: '40px' }}>Join the thousands of developers building on MedChain today.</p>
                        <button className="lp-btn lp-btn-primary">Request Demo Access</button>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="lp-section">
                <div className="lp-container">
                    <h2 className="lp-heading-hero" style={{ fontSize: '32px', textAlign: 'center', marginBottom: '64px' }}>Frequently Asked Questions</h2>
                    <div className="lp-faq-container">
                        {[
                            { q: 'How is data stored?', a: 'MedChain uses a hybrid approach, storing encrypted data on IPFS and references to that data on the Ethereum blockchain.' },
                            { q: 'Is it HIPAA compliant?', a: 'Yes, our platform is designed to meet and exceed HIPAA compliance standards through advanced encryption and decentralized workflows.' },
                            { q: 'How much does it cost?', a: 'We offer flexible pricing based on the volume of data and number of active smart contracts. Contact sales for a custom quote.' }
                        ].map((faq, i) => (
                            <div key={i} className={`lp-faq-item ${activeFaq === i ? 'active' : ''}`} onClick={() => toggleFaq(i)}>
                                <div className="lp-faq-question">
                                    <h4>{faq.q}</h4>
                                    <span>{activeFaq === i ? '−' : '+'}</span>
                                </div>
                                <div className="lp-faq-answer">
                                    <p>{faq.a}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="lp-section" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.05)', padding: '60px 0' }}>
                <div className="lp-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="lp-logo">
                        <span style={{ color: '#4F46E5' }}>Med</span>Chain
                    </div>
                    <p style={{ fontSize: '12px', color: 'var(--lp-text-muted)' }}>© 2026 MedChain Security. All rights reserved.</p>
                    <div className="lp-nav-links" style={{ gap: '24px' }}>
                        <span className="lp-nav-link" style={{ fontSize: '12px' }}>Privacy Policy</span>
                        <span className="lp-nav-link" style={{ fontSize: '12px' }}>Terms of Service</span>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
