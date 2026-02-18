// Mock Wallet Logic for Hackathon
export const mockWallet = async () => {
    console.log("Initializing wallet connection...");

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // 20% failure simulation
            if (Math.random() < 0.2) {
                return reject(new Error("Connection Failed"));
            }

            console.log("Wallet connected successfully.");
            resolve({
                address: '0xA7F3C9129F1234567890123456789012345691BC',
            });
        }, 1200);
    });
};

export default mockWallet;
