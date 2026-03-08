const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export async function fetchAssets() {
  const res = await fetch(`${API_URL}/api/assets`);
  if (!res.ok) throw new Error('Failed to fetch assets');
  return res.json();
}

export async function fetchAsset(address: string) {
  const res = await fetch(`${API_URL}/api/assets/${address}`);
  if (!res.ok) throw new Error('Failed to fetch asset');
  return res.json();
}

export async function fetchTrades(params?: { userAddress?: string; assetAddress?: string }) {
  const query = new URLSearchParams(params as any).toString();
  const res = await fetch(`${API_URL}/api/trades?${query}`);
  if (!res.ok) throw new Error('Failed to fetch trades');
  return res.json();
}

export async function fetchStats() {
  const res = await fetch(`${API_URL}/api/stats`);
  if (!res.ok) throw new Error('Failed to fetch stats');
  return res.json();
}
