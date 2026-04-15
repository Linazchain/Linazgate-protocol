
"use client";
import React, { useEffect } from "react";
import {
  FeaturedCard, YieldCard, CategoryGrid,
  TrendingRow, NewsCard, NewsFilterBar,
} from "@/components/patterns/discover";
import { Text, Spacer, Divider } from "@/components/primitives";
import { SkeletonNewsCard } from "@/components/ui/Skeleton";
import { useDiscoverStore } from "@/store";

export default function DiscoverPage() {
  const {
    featured, yield: yieldOps, categories,
    trending, newsFilter, setNewsFilter,
    filteredNews, isLoading, refresh,
  } = useDiscoverStore();

  useEffect(() => { refresh(); }, []);

  const news = filteredNews();

  return (
    <div>
      <div className="pt-4">
        <div className="flex items-center justify-between px-4 mb-3">
          <Text variant="title" color="primary">Featured</Text>
        </div>
        <div className="flex gap-3 px-4 pb-2 overflow-x-auto" style={{ scrollbarWidth:"none" }}>
          {featured.map(l => <FeaturedCard key={l.id} listing={l}/>)}
        </div>
      </div>

      <Spacer size="5"/><Divider strength="subtle"/>

      <div className="pt-4">
        <div className="flex items-center justify-between px-4 mb-1">
          <Text variant="title" color="primary">Earn</Text>
          <Text variant="caption" color="tertiary">Staking & flexible yield</Text>
        </div>
        {yieldOps.map(y => <YieldCard key={y.id} opportunity={y}/>)}
      </div>

      <Spacer size="5"/><Divider strength="subtle"/>

      <div className="pt-4">
        <div className="px-4 mb-1">
          <Text variant="title" color="primary">Trending</Text>
          <Text variant="caption" color="tertiary">Top movers this week</Text>
        </div>
        <Spacer size="2"/>
        {trending.map((a, i) => <TrendingRow key={a.assetId} asset={a} rank={i+1}/>)}
      </div>

      <Spacer size="5"/><Divider strength="subtle"/>

      <div className="pt-4">
        <div className="px-4 mb-3">
          <Text variant="title" color="primary">Categories</Text>
        </div>
        <CategoryGrid categories={categories}/>
      </div>

      <Spacer size="5"/><Divider strength="subtle"/>

      <div className="pt-4">
        <div className="px-4 mb-2">
          <Text variant="title" color="primary">RWA News</Text>
          <Text variant="caption" color="tertiary">Strictly real-world asset coverage</Text>
        </div>
        <NewsFilterBar active={newsFilter} onChange={setNewsFilter}/>
        <Spacer size="1"/>
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => <SkeletonNewsCard key={i}/>)
          : news.map(post => <NewsCard key={post.id} post={post}/>)
        }
      </div>
      <Spacer size="4"/>
    </div>
  );
}
