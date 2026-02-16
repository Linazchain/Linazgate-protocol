#!/usr/bin/env bash
set -e

echo "=== LINAZGATE MAINNET DEPLOY ==="

if [ -z "$DEPLOYER_PRIVATE_KEY" ]; then
  echo "ERROR: Missing DEPLOYER_PRIVATE_KEY"
  exit 1
fi

export POLYGON_RPC_URL="https://polygon-rpc.com"

echo "Using Node:"
node -v

echo "Compiling contracts..."
npx hardhat compile

echo "Deploying Phase 1 core..."
npx hardhat run scripts/deployPhase1.ts --network polygon

echo "Deploying Final Router..."
npx hardhat run scripts/deployFinalRouter.ts --network polygon

echo "Activating Security Layer..."
npx hardhat run scripts/activateSecurity.ts --network polygon

echo "Verifying Protocol State..."
npx hardhat run scripts/verifyProtocolState.ts --network polygon

echo "=== LINAZGATE MAINNET DEPLOY COMPLETE ==="
