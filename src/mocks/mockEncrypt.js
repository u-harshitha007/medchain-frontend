// Mock Encrypt Module
// Replace with real encryption (e.g., AES-256, RSA)
// by changing only this file.

export const mockEncrypt = (file) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const fileName = typeof file === 'string' ? file : file?.name || 'unknown';
            const timestamp = Date.now();
            const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
            let encrypted = '';
            for (let i = 0; i < 44; i++) {
                const code = fileName.charCodeAt(i % fileName.length);
                encrypted += chars[(code * (i + 1) + timestamp + i * 3) % chars.length];
            }
            resolve({
                encryptedData: encrypted + '==',
                algorithm: 'AES-256-GCM (Mock)',
                iv: Math.random().toString(36).substring(2, 14),
                timestamp: new Date().toISOString(),
            });
        }, 800);
    });
};

export default mockEncrypt;
