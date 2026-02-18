// MOCK WALLET ADAPTER
// Switch to real implementation by changing the export

const MOCK_DELAY = 1500;
const MOCK_ADDRESS = "0x71C7656EC7ab88b098defB751B7401B5f6d8976F";

export const connectWallet = async () => {
    console.log("Connecting to MOCK wallet...");
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("MOCK wallet connected.");
            resolve(MOCK_ADDRESS);
        }, MOCK_DELAY);
    });
};

export const disconnectWallet = async () => {
    console.log("Disconnecting MOCK wallet...");
    return Promise.resolve();
};

export const getWalletAddress = () => {
    return MOCK_ADDRESS;
};
