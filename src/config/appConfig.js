// Application Configuration
// Central config for the blockchain healthcare app

const APP_ID = "MOCK_1002";

const appConfig = {
    APP_ID,
    APP_NAME: "MedChain",
    APP_TAGLINE: "Decentralized Healthcare Records on Blockchain",
    VERSION: "1.0.0",
    NETWORK: "Ethereum Mainnet (Mock)",
    CHAIN_ID: "0x1",
    // Set to true when integrating real blockchain
    USE_REAL_BLOCKCHAIN: false,
    USE_REAL_WALLET: false,
    USE_REAL_ENCRYPTION: false,
};

export default appConfig;
export { APP_ID };
