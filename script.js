let currentAccount = null;

const connectButton = document.getElementById('connectButton');
const disconnectButton = document.getElementById('disconnectButton');
const statusCard = document.getElementById('statusCard');
const connectSection = document.getElementById('connectSection');
const walletAddress = document.getElementById('walletAddress');
const networkBadge = document.getElementById('networkBadge');
const errorMessage = document.getElementById('errorMessage');

async function connectWallet() {
    try {
        if (!window.ethereum) {
            showError('MetaMask no está instalado. Por favor, instálalo desde metamask.io');
            return;
        }

        connectButton.disabled = true;
        connectButton.textContent = 'Conectando...';

        const accounts = await window.ethereum.request({
            method: 'eth_requestAccounts'
        });

        currentAccount = accounts[0];

        const chainId = await window.ethereum.request({
            method: 'eth_chainId'
        });

        displayConnectedState(currentAccount, chainId);
        hideError();

    } catch (error) {
        console.error('Error al conectar:', error);
        if (error.code === 4001) {
            showError('Conexión rechazada por el usuario');
        } else {
            showError('Error al conectar la wallet. Intenta nuevamente.');
        }
        connectButton.disabled = false;
        connectButton.textContent = 'Conectar Wallet';
    }
}

function displayConnectedState(account, chainId) {
    const networkName = getNetworkName(chainId);

    walletAddress.textContent = account;
    networkBadge.textContent = networkName;

    connectSection.style.display = 'none';
    statusCard.classList.add('active');
}

function disconnectWallet() {
    currentAccount = null;
    statusCard.classList.remove('active');
    connectSection.style.display = 'block';
    connectButton.disabled = false;
    connectButton.textContent = 'Conectar Wallet';
    hideError();
}

function getNetworkName(chainId) {
    const networks = {
        '0x1': 'Ethereum Mainnet',
        '0x5': 'Goerli Testnet',
        '0xaa36a7': 'Sepolia Testnet',
        '0x89': 'Polygon Mainnet',
        '0x38': 'BSC Mainnet'
    };
    return networks[chainId] || `Network ID: ${chainId}`;
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('active');
}

function hideError() {
    errorMessage.classList.remove('active');
}

connectButton.addEventListener('click', connectWallet);
disconnectButton.addEventListener('click', disconnectWallet);

if (window.ethereum) {
    window.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length === 0) {
            disconnectWallet();
        } else if (currentAccount && accounts[0] !== currentAccount) {
            currentAccount = accounts[0];
            walletAddress.textContent = accounts[0];
        }
    });

    window.ethereum.on('chainChanged', () => {
        window.location.reload();
    });
}