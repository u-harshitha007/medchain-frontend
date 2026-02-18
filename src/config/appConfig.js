import { mockWallet } from '../mocks/mockWallet';

const APP_ID = "MOCK";
const walletConnector = mockWallet;

const appConfig = {
    APP_ID,
    walletConnector,
    APP_NAME: "MedChain",
    VERSION: "1.0.0",
};

export default appConfig;
export { APP_ID, walletConnector };
