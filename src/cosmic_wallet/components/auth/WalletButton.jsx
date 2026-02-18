import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, Wallet, CheckCircle2, AlertCircle } from 'lucide-react';
import { mockWallet } from '../../../mocks/mockWallet';

const WalletButton = ({ onLogin }) => {
    const [status, setStatus] = useState('idle'); // idle, connecting, connected, error
    const [address, setAddress] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    const handleConnect = async () => {
        if (status === 'connecting' || status === 'connected') return;

        setStatus('connecting');
        setErrorMsg('');

        try {
            // Using the MOCK wallet connector
            const walletData = await mockWallet();

            if (walletData && walletData.address) {
                setAddress(walletData.address);
                setStatus('connected');

                // Propagate login event
                if (onLogin) {
                    onLogin({
                        address: walletData.address,
                        role: 'Patient', // Default role for mock
                        ...walletData
                    });
                }
            } else {
                throw new Error("Invalid wallet data");
            }
        } catch (err) {
            console.error(err);
            setStatus('error');
            setErrorMsg('Connection Failed');
        }
    };

    const formatAddress = (addr) => {
        if (!addr) return '';
        return `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`;
    };

    return (
        <div className="relative group">
            {/* Main Button */}
            <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleConnect}
                className={`
                    relative z-10
                    flex items-center justify-center gap-3
                    px-8 py-4
                    min-w-[220px]
                    rounded-[var(--la-radius-lg)]
                    font-mono font-bold tracking-widest text-sm
                    uppercase
                    transition-all duration-300
                    backdrop-blur-xl
                    border
                    shadow-[0_0_20px_rgba(0,0,0,0.5)]
                    ${status === 'error'
                        ? 'bg-red-900/20 border-red-500/50 text-red-100 shadow-red-500/20'
                        : status === 'connected'
                            ? 'bg-emerald-900/20 border-emerald-500/50 text-emerald-100 shadow-emerald-500/20'
                            : 'bg-[var(--la-surface-raw)]/30 border-[var(--la-border)] text-white hover:border-[hsl(var(--la-accent-indigo))]/50 hover:bg-[var(--la-surface)]/50 hover:shadow-[0_0_20px_hsla(var(--la-accent-indigo),0.2)]'
                    }
                `}
            >
                {status === 'idle' && (
                    <>
                        <Wallet className="w-4 h-4" />
                        <span>Connect Wallet</span>
                    </>
                )}

                {status === 'connecting' && (
                    <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Initializing...</span>
                    </>
                )}

                {status === 'connected' && (
                    <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span className="font-mono">{formatAddress(address)}</span>
                    </>
                )}

                {status === 'error' && (
                    <>
                        <AlertCircle className="w-4 h-4 text-red-400" />
                        <span>{errorMsg}</span>
                    </>
                )}

                {/* Connecting scanline effect */}
                {status === 'connecting' && (
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                        animate={{ x: ['-100%', '100%'] }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                )}
            </motion.button>

            {/* Premium Glow Underlay */}
            <div className={`
                absolute -inset-1 rounded-[var(--la-radius-lg)] blur opacity-40 transition-opacity duration-500 group-hover:opacity-75
                ${status === 'connected' ? 'bg-emerald-500' : 'bg-[hsl(var(--la-accent-indigo))]'}
            `} />
        </div>
    );
};

export default WalletButton;
