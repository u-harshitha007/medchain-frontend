// Mock Hash Module
// Replace with real blockchain hashing (e.g., SHA-256, keccak256)
// by changing only this file.

export const mockHash = (data) => {
    const chars = '0123456789abcdef';
    let hash = '0x';
    const seed = typeof data === 'string' ? data : JSON.stringify(data);
    for (let i = 0; i < 64; i++) {
        const charCode = seed.charCodeAt(i % seed.length);
        hash += chars[(charCode * (i + 1) * 7 + i * 13) % 16];
    }
    return hash;
};

export default mockHash;
