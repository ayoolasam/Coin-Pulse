import React, { Suspense } from 'react';

import TrendingCoins from '@/components/home/TrendingCoins';
import CoinOverview from '@/components/home/CoinOverview';
import {
  CoinOverviewFallback,
  TrendingCoinsFallback,
  CategoriesFallback,
} from '@/components/home/fallback';
import Categories from '@/components/home/Categories';
import { NextPageProps } from '@/types';

const Page = async ({ searchParams }: NextPageProps) => {
  return (
    <main className="main-container">
      <section className="home-grid">
        <Suspense fallback={<CoinOverviewFallback />}>
          <CoinOverview />
        </Suspense>

        <Suspense fallback={<TrendingCoinsFallback />}>
          <TrendingCoins />
        </Suspense>
      </section>

      <section className="w-full mt-7 space-y-4">
        <Suspense fallback={<CategoriesFallback />}>
          <Categories searchParams={searchParams} />
        </Suspense>
      </section>
    </main>
  );
};

export default Page;
