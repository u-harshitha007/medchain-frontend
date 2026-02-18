import React from 'react';
import './DashboardPages.css';

const TEAM_MEMBERS = [
    {
        name: 'Pavan',
        role: 'Blockchain Developer',
        desc: 'Smart contract development, blockchain protocol design, and on-chain data management.',
        gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
        icon: '⛓️',
    },
    {
        name: 'Kirthi',
        role: 'Backend Engineer',
        desc: 'API architecture, database design, server infrastructure, and system integration.',
        gradient: 'linear-gradient(135deg, #10b981, #059669)',
        icon: '🛠️',
    },
    {
        name: 'Harshitha',
        role: 'Frontend & Wallet Integration',
        desc: 'React UI development, Web3 wallet connectivity, and user experience design.',
        gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
        icon: '🎨',
    },
    {
        name: 'Chandan',
        role: 'System Architecture',
        desc: 'System design, infrastructure planning, security architecture, and DevOps workflows.',
        gradient: 'linear-gradient(135deg, #ef4444, #dc2626)',
        icon: '🏗️',
    },
];

export default function TeamPage() {
    return (
        <div className="page-team">
            <div className="page-title-section">
                <h1 className="page-title">Our Team</h1>
                <p className="page-desc">The builders behind MedChain</p>
            </div>

            <div className="team-grid">
                {TEAM_MEMBERS.map((member, i) => (
                    <div className="team-card" key={i}>
                        <div className="team-avatar" style={{ background: member.gradient }}>
                            <span className="team-initial">{member.name[0]}</span>
                        </div>
                        <div className="team-info">
                            <span className="team-emoji">{member.icon}</span>
                            <h3 className="team-name">{member.name}</h3>
                            <span className="team-role">{member.role}</span>
                            <p className="team-desc">{member.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
