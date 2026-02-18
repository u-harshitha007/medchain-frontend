// Mock Wallet Module
// Replace this with real wallet integration (e.g., MetaMask, WalletConnect)
// by changing only this file.

const MOCK_ADDRESSES = [
    '0x7a23F4b8c91D2e3a5B6c7D8e9F0a1B2c3D4e5F6',
    '0x1b34A5c6D7e8F9a0B1c2D3e4F5a6B7c8D9e0F1',
    '0x9c45B6d7E8f9A0b1C2d3E4f5A6b7C8d9E0f1A2',
];

export const mockWallet = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const randomIndex = Math.floor(Math.random() * MOCK_ADDRESSES.length);
            resolve({
                address: MOCK_ADDRESSES[randomIndex],
                chainId: '0x1',
                network: 'Ethereum Mainnet (Mock)',
            });
        }, 1500);
    });
};

export default mockWallet;
