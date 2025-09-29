const { ethers } = require("ethers");

async function main() {
    const provider = new ethers.providers.InfuraProvider("mainnet", "YOUR-INFURA-PROJECT-ID");
    const blockNumber = await provider.getBlockNumber();
    console.log("Current block number:", blockNumber);
}

main().catch(console.error);
