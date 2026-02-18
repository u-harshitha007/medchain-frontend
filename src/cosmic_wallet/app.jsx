import React from 'react';
import CosmicBackground from './components/effects/CosmicBackground';
import LoginPanel from './components/auth/LoginPanel';
import '../index.css';

const CosmicWalletApp = () => {
    return (
        <div className="relative w-full h-screen overflow-hidden bg-black text-white font-sans selection:bg-cyan-500/30">

            {/* 3D Background Layer */}
            <CosmicBackground />

            {/* UI Layer */}
            <div className="relative z-10 w-full h-full flex items-center justify-center p-4">
                <LoginPanel />
            </div>

            {/* Overlay Vignette for Cinematic Feel */}
            <div className="absolute inset-0 pointer-events-none bg-radial-gradient from-transparent via-transparent to-black/80 z-20" />

            {/* Noise Texture Overlay (optional, for film grain effect) */}
            <div className="absolute inset-0 z-30 opacity-[0.03] pointer-events-none mix-blend-overlay"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
            />
        </div>
    );
};

export default CosmicWalletApp;
