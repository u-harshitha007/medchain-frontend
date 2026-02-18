import React from 'react';
import CosmicBackground from './components/effects/CosmicBackground';
import LoginPanel from './components/auth/LoginPanel';
import ConnectWallet from '../components/ConnectWallet';
import '../index.css';

const CosmicWalletApp = ({ onLogin }) => {
    return (
        <div className="relative w-full h-screen overflow-hidden bg-[var(--la-bg)] text-[var(--la-text-primary)] font-sans selection:bg-cyan-500/30">
            {/* UI Layer */}
            <div className="relative z-10 w-full h-full flex flex-col">
                <header className="w-full h-20 px-8 flex items-center justify-between border-b border-[var(--la-border)] bg-[var(--la-bg)]/80 backdrop-blur-md">
                    <div className="text-xl font-bold tracking-tight">
                        <span className="text-[hsl(var(--la-accent-indigo))]">Event</span>Horizon
                    </div>
                    <ConnectWallet />
                </header>

                <main className="flex-1 flex items-center justify-center p-4">
                    <LoginPanel onLogin={onLogin} />
                </main>
            </div>

            {/* Background Layer (Maintaining its own cosmic effects) */}
            <CosmicBackground />
        </div>
    );
};

export default CosmicWalletApp;
