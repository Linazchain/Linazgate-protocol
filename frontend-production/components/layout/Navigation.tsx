'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import Link from 'next/link';

export function Navigation() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  return (
    <nav className="bg-white border-b border-silver-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-2xl font-bold text-sage-700">
              LinazGate
            </Link>
            <div className="hidden md:flex space-x-6">
              <Link href="/markets" className="text-silver-600 hover:text-sage-600">Markets</Link>
              <Link href="/trade" className="text-silver-600 hover:text-sage-600">Trade</Link>
              <Link href="/portfolio" className="text-silver-600 hover:text-sage-600">Portfolio</Link>
            </div>
          </div>
          
          <div>
            {isConnected ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-silver-600">
                  {address?.slice(0, 6)}...{address?.slice(-4)}
                </span>
                <button
                  onClick={() => disconnect()}
                  className="px-4 py-2 bg-sage-600 text-white rounded-lg hover:bg-sage-700"
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <button
                onClick={() => connect({ connector: connectors[0] })}
                className="px-4 py-2 bg-sage-600 text-white rounded-lg hover:bg-sage-700"
              >
                Connect Wallet
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
