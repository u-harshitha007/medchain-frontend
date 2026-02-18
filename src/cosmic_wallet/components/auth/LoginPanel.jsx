import React from 'react';
import { motion } from 'framer-motion';
import WalletButton from './WalletButton';
import { APP_ID } from '../../../config/appConfig';

const LoginPanel = ({ onLogin }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-50 flex flex-col items-center justify-center p-1 w-full max-w-md mx-auto"
        >
            {/* Cinematic Border Container */}
            <div className="relative w-full p-8 overflow-hidden rounded-[var(--la-radius-xl)] bg-[var(--la-surface)]/60 backdrop-blur-2xl border border-[var(--la-border)] shadow-2xl">

                {/* Decorative border lines */}
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[hsl(var(--la-accent-indigo))] to-transparent opacity-50" />
                <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[hsl(var(--la-accent-purple))] to-transparent opacity-50" />

                <div className="relative z-10 flex flex-col items-center gap-6">
                    {/* Floating Logo/Icon */}
                    <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="mb-2"
                    >
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[hsl(var(--la-accent-indigo))] via-[hsl(var(--la-accent-purple))] to-[hsl(var(--la-accent-cyan))] p-[2px]">
                            <div className="w-full h-full rounded-full bg-[var(--la-bg)] flex items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0 bg-[hsl(var(--la-accent-indigo))]/20 blur-md" />
                                <div className="w-3 h-3 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                            </div>
                        </div>
                    </motion.div>

                    <div className="text-center">
                        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 tracking-tight uppercase">
                            EVENT HORIZON
                        </h1>
                        <p className="mt-2 text-xs font-mono text-[hsl(var(--la-accent-indigo))]/60 tracking-[0.2em] uppercase">
                            System ID: {APP_ID}
                        </p>
                    </div>

                    <div className="w-full h-px bg-[var(--la-border)] my-2" />

                    <WalletButton onLogin={onLogin} />

                    <div className="mt-4 text-[10px] text-[var(--la-text-muted)] font-mono text-center leading-relaxed">
                        SECURE CONNECTION ESTABLISHED<br />
                        ACCESSING DECENTRALIZED NETWORK LAYER
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default LoginPanel;
