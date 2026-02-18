import React, { useState } from 'react';
import { walletConnector } from '../config/appConfig';

const ConnectWallet = () => {
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [address, setAddress] = useState('');

    const handleConnect = async () => {
        if (status === 'loading') return;

        setStatus('loading');
        try {
            // Secure architecture: calling the connector from config
            const connector = walletConnector();
            const walletData = await connector;

            setAddress(walletData.address);
            setStatus('success');
        } catch (err) {
            console.error(err);
            setStatus('error');
        }
    };

    const formatAddress = (addr) => {
        if (!addr) return '';
        return `${addr.substring(0, 8)}...${addr.substring(addr.length - 4)}`;
    };

    return (
        <div className="flex flex-col items-end gap-2">
            <button
                onClick={handleConnect}
                disabled={status === 'loading'}
                className="lp-btn lp-btn-primary min-w-[160px] flex items-center justify-center gap-2"
            >
                {status === 'loading' && <span className="cw-spinner w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>}
                {status === 'success' ? formatAddress(address) : status === 'loading' ? 'Connecting...' : 'Connect Wallet'}
            </button>

            {status === 'error' && (
                <span className="text-xs text-red-500 font-medium bg-red-500/10 px-2 py-1 rounded">
                    Connection failed. Retry.
                </span>
            )}
        </div>
    );
};

export default ConnectWallet;
