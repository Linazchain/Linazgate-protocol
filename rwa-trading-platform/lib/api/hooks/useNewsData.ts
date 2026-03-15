'use client';
import { useEffect, useRef } from 'react';
import { useDiscoverStore } from '@/store';

export function useNewsData() {
  const fetched = useRef(false);
  useEffect(() => {
    if (fetched.current) return;
    fetched.current = true;
    fetch('/api/news?limit=30')
      .then(r => r.json())
      .then(({ data }) => { if (data?.length) useDiscoverStore.setState({ news: data }); })
      .catch(() => {});
  }, []);
}
