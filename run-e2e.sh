#!/usr/bin/env bash
set -e

echo "==============================="
echo " LINAZGATE E2E SYSTEM TEST"
echo "==============================="

NETWORK=localhost

echo "Compiling..."
npx hardhat compile

echo "Deploying Phase 1 core..."
npx hardhat run scripts/deployPhase1.ts --network $NETWORK

echo "Registering test asset..."
npx hardhat run scripts/registerTestAsset.ts --network $NETWORK

echo "Setting legitimacy score..."
npx hardhat run scripts/setLegitimacy.ts --network $NETWORK

echo "Requesting quote..."
npx hardhat run scripts/testQuote.ts --network $NETWORK

echo "Executing final swap..."
npx hardhat run scripts/executeFinalSwap.ts --network $NETWORK

echo "Tracing fees..."
npx hardhat run scripts/traceFees.ts --network $NETWORK

echo "Dumping protocol state..."
npx hardhat run scripts/protocolState.ts --network $NETWORK

echo "==============================="
echo " E2E TEST PASSED"
echo " LINAZGATE MACHINE WORKS"
echo "==============================="
