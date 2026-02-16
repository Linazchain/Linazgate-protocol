# LinazGate Backend Analysis Report

**Generated:** 2026-02-16 10:16:04 UTC
**Purpose:** Complete backend state documentation for developer handoff

---

## Table of Contents
1. [Project Structure](#project-structure)
2. [Technology Stack](#technology-stack)
3. [Environment Configuration](#environment-configuration)
4. [Database Schema](#database-schema)
5. [API Endpoints](#api-endpoints)
6. [Smart Contracts](#smart-contracts)
7. [Authentication & Security](#authentication--security)
8. [Third-Party Integrations](#third-party-integrations)
9. [Configuration Files](#configuration-files)
10. [Dependencies](#dependencies)
11. [Code Statistics](#code-statistics)
12. [Git History](#git-history)
13. [Outstanding TODOs](#outstanding-todos)
14. [Deployment Configuration](#deployment-configuration)

---

## 1. Project Structure

```
.
├── BACKEND_ANALYSIS.md
├── LICENSE
├── PROOF.md
├── README.md
├── artifacts
│   ├── @openzeppelin
│   │   └── contracts
│   │       ├── interfaces
│   │       ├── token
│   │       └── utils
│   ├── build-info
│   │   ├── 16cd0a784a4730f1c10980732ee22c86.json
│   │   ├── 3d1e23cc28c0033a1eeb1313a42afbdc.json
│   │   ├── 71f3d359985985aedc85e0c0dbf8fcbc.json
│   │   ├── 728684b9eae8a63e67be45847682ba01.json
│   │   ├── 90a1566cff12d2fb5dd15a7c5322065f.json
│   │   └── f4ad999887e3f43b24be813559afd956.json
│   └── contracts
│       ├── AssetRegistry.sol
│       │   ├── AssetRegistry.dbg.json
│       │   └── AssetRegistry.json
│       ├── FeeModule.sol
│       │   ├── FeeModule.dbg.json
│       │   └── FeeModule.json
│       ├── ILiquidityAdapter.sol
│       │   ├── ILiquidityAdapter.dbg.json
│       │   └── ILiquidityAdapter.json
│       ├── LegitimacyModule.sol
│       │   ├── LegitimacyModule.dbg.json
│       │   └── LegitimacyModule.json
│       ├── MockPAXG.sol
│       │   ├── MockPAXG.dbg.json
│       │   └── MockPAXG.json
│       ├── MockPool.sol
│       │   ├── MockPool.dbg.json
│       │   └── MockPool.json
│       ├── MockUSDC.sol
│       │   ├── MockUSDC.dbg.json
│       │   └── MockUSDC.json
│       ├── MockUniversalAdapter.sol
│       │   ├── MockUniversalAdapter.dbg.json
│       │   └── MockUniversalAdapter.json
│       └── TradeRouter.sol
│           ├── TradeRouter.dbg.json
│           └── TradeRouter.json
├── cache
│   └── solidity-files-cache.json
├── contracts
│   ├── AssetRegistry.sol
│   ├── FeeModule.sol
│   ├── ILiquidityAdapter.sol
│   ├── LegitimacyModule.sol
│   ├── MockPAXG.sol
│   ├── MockPool.sol
│   ├── MockUSDC.sol
│   ├── MockUniversalAdapter.sol
│   └── TradeRouter.sol
├── deploy-mainnet.sh
├── deployment-manifest.json
├── frontend
│   ├── README.md
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── pnpm-lock.yaml
│   ├── public
│   │   └── vite.svg
│   ├── src
│   │   ├── App.css
│   │   ├── App.tsx
│   │   ├── assets
│   │   │   └── react.svg
│   │   ├── index.css
│   │   └── main.tsx
│   ├── tsconfig.app.json
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   └── vite.config.ts
├── hardhat.config.ts
├── linazchain-wallet
│   ├── README.md
│   ├── app
│   │   ├── discover
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── home
│   │   ├── layout.tsx
│   │   ├── markets
│   │   │   ├── [symbol]
│   │   │   └── page.tsx
│   │   ├── page.tsx
│   │   ├── trade
│   │   │   └── page.tsx
│   │   └── wallet
│   │       └── page.tsx
│   ├── components
│   │   ├── Web3Provider.tsx
│   │   ├── discover
│   │   ├── home
│   │   ├── layout
│   │   │   └── BottomNav.tsx
│   │   ├── markets
│   │   │   └── PriceChart.tsx
│   │   ├── shared
│   │   │   └── Card.tsx
│   │   ├── trade
│   │   │   ├── PerpGateway.tsx
│   │   │   └── TradePanel.tsx
│   │   └── wallet
│   │       ├── ActionButtons.tsx
│   │       └── BalanceCard.tsx
│   ├── configs
│   ├── lib
│   │   ├── contracts
│   │   │   └── index.ts
│   │   └── hooks
│   │       ├── useSwapRWA.ts
│   │       └── useWalletData.ts
│   ├── next-env.d.ts
│   ├── next.config.js
│   ├── next.config.mjs
│   ├── package-lock.json
│   ├── package.json
│   ├── postcss.config.mjs
│   ├── public
│   │   └── assets
│   │       ├── banners
│   │       └── icons
│   ├── src
│   │   └── app
│   │       ├── favicon.ico
│   │       ├── fonts
│   │       ├── globals.css
│   │       ├── layout.tsx
│   │       └── page.tsx
│   ├── store
│   ├── tailwind.config.ts
│   └── tsconfig.json
├── package-lock.json
├── package.json
├── project_code_compilation_20260121_172755.md
├── project_code_compilation_20260121_173639.md
├── project_code_compilation_20260121_231801.md
├── project_code_compilation_20260202_141509.md
├── run-e2e.sh
├── scripts
│   ├── activateSecurity.ts
│   ├── addUSDY.ts
│   ├── checkSecuritySettings.ts
│   ├── checkTreasury.ts
│   ├── deploy.ts
│   ├── deployFinalRouter.ts
│   ├── deployHardened.ts
│   ├── deployMocks.ts
│   ├── deployPhase0Final.ts
│   ├── deployPhase1.ts
│   ├── deploySecurityV1.ts
│   ├── devHandover.ts
│   ├── emergencyTankScore.ts
│   ├── executeFinalSwap.ts
│   ├── finalGreenTest.ts
│   ├── finalizePhase1.ts
│   ├── marketReport.ts
│   ├── phase0Manifest.ts
│   ├── phase0SwapTest.ts
│   ├── protocolState.ts
│   ├── registerAndScore.ts
│   ├── registerTestAsset.ts
│   ├── setLegitimacy.ts
│   ├── setupBlockedAsset.ts
│   ├── syncRegistry.ts
│   ├── testFullSpotWorkflow.ts
│   ├── testQuote.ts
│   ├── traceFees.ts
│   └── verifyProtocolState.ts
├── start-local-chain.sh
├── test
│   ├── AssetRegistry.test.ts
│   ├── FeeModule.test.ts
│   ├── LegitimacyModule.test.ts
│   └── TradeRouter.test.ts
└── tsconfig.json

54 directories, 129 files
```

## 2. Technology Stack

### Backend Framework
**Node.js Project Detected**
```json
{
  "name": "linazgate-protocol",
  "version": "1.0.0",
  "description": "Global Home for Real-World Asset Tokenization",
  "type": "commonjs",
  "scripts": {
    "compile": "hardhat compile",
    "test": "hardhat test",
    "clean": "rm -rf cache artifacts typechain-types"
  },
  "devDependencies": {
    "hardhat": "2.19.5",
    "@nomicfoundation/hardhat-ethers": "3.0.5",
    "@nomicfoundation/hardhat-chai-matchers": "2.0.6",
    "@nomicfoundation/hardhat-verify": "1.1.1",
    "@typechain/ethers-v6": "0.4.3",
    "@typechain/hardhat": "8.0.3",
    "typechain": "8.3.2",
    "ethers": "6.10.0",
    "chai": "4.3.10",
    "ts-node": "10.9.2",
    "typescript": "5.3.3",
    "@openzeppelin/contracts": "5.0.2",
    "dotenv": "16.3.1"
  }
}
```

### Smart Contracts
**Hardhat Framework Detected**
```javascript
import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-ethers";
import "@nomicfoundation/hardhat-chai-matchers";
import "@nomicfoundation/hardhat-verify";
import * as dotenv from "dotenv";

dotenv.config();

const config: HardhatUserConfig = {
  solidity: "0.8.20",
  networks: {
    amoy: {
      url: process.env.POLYGON_AMOY_RPC || "https://rpc-amoy.polygon.technology",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
      chainId: 80002,
    },
    hardhat: {},
  },
  typechain: {
    outDir: "typechain-types",
    target: "ethers-v6",
  },
  etherscan: {
    apiKey: {
      // Key must match the network name 'amoy' exactly
      amoy: process.env.POLYGONSCAN_API_KEY || "",
    },
    customChains: [
      {
        network: "amoy",
        chainId: 80002,
        urls: {
          apiURL: "https://api.etherscan.io/v2/api",
          browserURL: "https://amoy.polygonscan.com"
        }
      }
    ]
  },
};

export default config;
```

## 3. Environment Configuration

⚠️ No .env.example file found. Scanning for environment variable usage...
```
./node_modules/chai/karma.conf.js:  switch (process.env.CHAI_TEST_ENV) {
./node_modules/chai/karma.sauce.js:    auth.SAUCE_USERNAME = process.env.SAUCE_USERNAME || null;
./node_modules/chai/karma.sauce.js:    auth.SAUCE_ACCESS_KEY = process.env.SAUCE_ACCESS_KEY || null;
./node_modules/chai/karma.sauce.js:  if (process.env.SKIP_SAUCE) return;
./node_modules/chai/karma.sauce.js:  var branch = process.env.TRAVIS_BRANCH || 'local'
./node_modules/chai/karma.sauce.js:  var tunnel = process.env.TRAVIS_JOB_NUMBER || ts;
./node_modules/chai/karma.sauce.js:  if (process.env.TRAVIS_JOB_NUMBER) {
./node_modules/chai/karma.sauce.js:    tags.push('travis@' + process.env.TRAVIS_JOB_NUMBER);
./node_modules/@types/node/process.d.ts:                 * node -e 'process.env.foo = "bar"' &#x26;&#x26; echo $foo
./node_modules/@types/node/cluster.d.ts:             * True if the process is a primary. This is determined by the `process.env.NODE_UNIQUE_ID`. If `process.env.NODE_UNIQUE_ID`
./node_modules/@types/node/module.d.ts:         * `process.env.NODE_COMPILE_CACHE` value to compile cache directory so the behavior can
./node_modules/@types/node/child_process.d.ts: * variable if `env` is in the `options` object. Otherwise, `process.env.PATH` is
./node_modules/@types/node/http.d.ts:         * new URL(`http://${process.env.HOST ?? 'localhost'}${request.url}`);
./node_modules/@types/node/http.d.ts:         * When `request.url` is `'/status?name=ryan'` and `process.env.HOST` is undefined:
./node_modules/@types/node/http.d.ts:         * > new URL(`http://${process.env.HOST ?? 'localhost'}${request.url}`);
./node_modules/@types/node/http.d.ts:         * Ensure that you set `process.env.HOST` to the server's host name, or consider replacing this part entirely. If using `req.headers.host`, ensure proper
./node_modules/@types/node/v8.d.ts:     *   const lang = process.env.BOOK_LANG || 'en_US';
./node_modules/prettier/index.js:    var debug = typeof process === "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...args) => console.error("SEMVER", ...args) : () => {
./node_modules/prettier/index.js:    var isSimpleWindowsTerm = process.platform === "win32" && !(process.env.TERM || "").toLowerCase().startsWith("xterm");
./node_modules/prettier/index.js:    var isSimpleWindowsTerm = process.platform === "win32" && !(process.env.TERM || "").toLowerCase().startsWith("xterm");
./node_modules/prettier/index.js:            if (process.env.PRETTIER_DEBUG) {
./node_modules/prettier/index.js:      var home = process.env.HOME;
./node_modules/prettier/index.js:      var user = process.env.LOGNAME || process.env.USER || process.env.LNAME || process.env.USERNAME;
./node_modules/prettier/index.js:        return process.env.USERPROFILE || process.env.HOMEDRIVE + process.env.HOMEPATH || home || null;
./node_modules/prettier/index.js:    if (resolve.length === 1 || process.env.PRETTIER_FALLBACK_RESOLVE) {
./node_modules/prettier/index.js:    if (process.env.npm_package_name === "pseudomap" && process.env.npm_lifecycle_script === "test")
./node_modules/prettier/index.js:      process.env.TEST_PSEUDOMAP = "true";
./node_modules/prettier/index.js:    if (typeof Map === "function" && !process.env.TEST_PSEUDOMAP) {
./node_modules/prettier/index.js:    var hasSymbol = typeof Symbol === "function" && process.env._nodeLRUCacheForceNoSymbol !== "1";
./node_modules/prettier/index.js:    if (typeof process !== "undefined" && (process.env && process.env.IGNORE_TEST_WIN32 || process.platform === "win32")) {
./node_modules/prettier/third-party.js:    var isSimpleWindowsTerm = process.platform === "win32" && !(process.env.TERM || "").toLowerCase().startsWith("xterm");
./node_modules/prettier/cli.js:    if (typeof process === "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG)) {
./node_modules/prettier/cli.js:    var DEBUG = process.env.NODE_DEBUG && /fs/.test(process.env.NODE_DEBUG);
./node_modules/@nomicfoundation/hardhat-verify/internal/undici.js:    if (process.env.http_proxy !== undefined) {
./node_modules/@nomicfoundation/hardhat-verify/internal/undici.js:        return new ProxyAgent(process.env.http_proxy);
./node_modules/@nomicfoundation/hardhat-verify/src/internal/undici.ts:  if (process.env.http_proxy !== undefined) {
./node_modules/@nomicfoundation/hardhat-verify/src/internal/undici.ts:    return new ProxyAgent(process.env.http_proxy);
./node_modules/io-ts/lib/index.js:            if (process.env.NODE_ENV !== 'production') {
./node_modules/io-ts/lib/index.js:            if (process.env.NODE_ENV !== 'production') {
./node_modules/io-ts/es6/index.js:            if (process.env.NODE_ENV !== 'production') {
./node_modules/io-ts/es6/index.js:            if (process.env.NODE_ENV !== 'production') {
./node_modules/hash-base/node_modules/readable-stream/readable.js:if (process.env.READABLE_STREAM === 'disable' && Stream) {
./node_modules/hash-base/node_modules/readable-stream/writable.js:if (process.env.READABLE_STREAM === 'disable') {
./node_modules/readable-stream/readable.js:if (process.env.READABLE_STREAM === 'disable' && Stream) {
./node_modules/fs.realpath/old.js:var DEBUG = process.env.NODE_DEBUG && /fs/.test(process.env.NODE_DEBUG);
./node_modules/argparse/argparse.js:        columns: +process.env.COLUMNS || process.stdout.columns || 80
./node_modules/hardhat/internal/util/download.js:    if (process.env.http_proxy !== undefined && (0, proxy_1.shouldUseProxy)(url)) {
./node_modules/hardhat/internal/util/download.js:        dispatcher = new ProxyAgent(process.env.http_proxy);
./node_modules/hardhat/internal/util/proxy.js:    const noProxy = process.env.NO_PROXY;
./node_modules/hardhat/internal/util/ci-detection.js:// This should also work in this CI providers because they set process.env.CI:
```

## 4. Database Schema


## 5. API Endpoints

### Route Definitions
#### ./linazchain-wallet/.next/server/interception-route-rewrite-manifest.js
```javascript
self.__INTERCEPTION_ROUTE_REWRITE_MANIFEST="[]";```


## 6. Smart Contracts

### Solidity Contracts
#### ./artifacts/@openzeppelin/contracts/interfaces/draft-IERC6093.sol
```solidity
