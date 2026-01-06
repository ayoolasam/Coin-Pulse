import React from 'react';
import DataTable from '@/components/DataTable';
import { DataTableColumn } from '@/types';

interface SkeletonRow {
  id: string;
}

const CoinOverviewFallback = () => {
  return (
    <div id="coin-overview-fallback" className="animate-pulse py-2 sm:py-4">
      <div className="header ">
        <div className="header-image bg-dark-400 rounded-full"></div>
        <div className="info">
          <div className="header-line-sm bg-dark-400 rounded"></div>
          <div className="header-line-lg bg-dark-400 rounded"></div>
        </div>
      </div>
      <div className="flex gap-2 mb-4">
        {Array.from({ length: 7 }).map((_, i) => (
          <div
            key={i}
            className="period-button-skeleton bg-dark-400 rounded"
          ></div>
        ))}
      </div>
      <div className="chart">
        <div className="chart-skeleton bg-dark-400 rounded-xl"></div>
      </div>
    </div>
  );
};

const TrendingCoinsFallback = () => {
  const skeletonColumns: DataTableColumn<SkeletonRow>[] = [
    {
      header: 'Name',
      cellClassName: 'name-cell',
      cell: () => (
        <div className="name-link">
          <div className="name-image bg-dark-400 rounded-full"></div>
          <div className="name-line bg-dark-400 rounded"></div>
        </div>
      ),
    },
    {
      header: '24h Change',
      cellClassName: 'change-cell',
      cell: () => (
        <div className="price-change">
          <div className="change-icon bg-dark-400 rounded-full"></div>
          <div className="change-line bg-dark-400 rounded"></div>
        </div>
      ),
    },
    {
      header: 'Price',
      cellClassName: 'price-cell',
      cell: () => <div className="price-line bg-dark-400 rounded"></div>,
    },
  ];

  const skeletonData: SkeletonRow[] = Array.from({ length: 6 }, (_, i) => ({
    id: `skeleton-${i}`,
  }));

  return (
    <div id="trending-coins-fallback" className="animate-pulse">
      <h4>Trending Coins</h4>
      <DataTable
        data={skeletonData}
        columns={skeletonColumns}
        rowKey={(row) => row.id}
        tableClassName="trending-coins-table"
        headerCellClassName="py-3!"
        bodyCellClassName="py-2!"
      />
    </div>
  );
};

const CategoriesFallback = () => {
  const skeletonColumns: DataTableColumn<SkeletonRow>[] = [
    {
      header: 'Category',
      cellClassName: 'category-cell',
      cell: () => <div className="h-4 w-32 bg-dark-400 rounded"></div>,
    },
    {
      header: 'Top Gainers',
      cellClassName: 'top-gainers-cell',
      cell: () => (
        <div className="flex gap-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-7 w-7 bg-dark-400 rounded-full"></div>
          ))}
        </div>
      ),
    },
    {
      header: '24h Change',
      cellClassName: '24h-change-cell',
      cell: () => <div className="h-4 w-16 bg-dark-400 rounded"></div>,
    },
    {
      header: 'Market Cap',
      cellClassName: 'market-cap-cell',
      cell: () => <div className="h-4 w-20 bg-dark-400 rounded"></div>,
    },
    {
      header: '24H volume',
      cellClassName: 'category-cell',
      cell: () => <div className="h-4 w-20 bg-dark-400 rounded"></div>,
    },
  ];

  const skeletonData: SkeletonRow[] = Array.from({ length: 10 }, (_, i) => ({
    id: `skeleton-${i}`,
  }));

  return (
    <div id="categories-fallback" className="animate-pulse">
      <h4>Top Categories</h4>
      <DataTable
        data={skeletonData}
        columns={skeletonColumns}
        rowKey={(row) => row.id}
        tableClassName="mt-3"
      />
    </div>
  );
};

export { CoinOverviewFallback, TrendingCoinsFallback, CategoriesFallback };
