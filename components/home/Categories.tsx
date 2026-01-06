import { fetcher } from '@/lib/coingecko.actions';
import { Category, DataTableColumn } from '@/types';
import React from 'react';
import { CategoriesFallback } from './fallback';
import DataTable from '../DataTable';
import Image from 'next/image';
import { cn, formatCurrency, formatPercentage } from '@/lib/utils';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { PaginationDemo } from '../Pagination';

interface CategoriesProps {
  searchParams?: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
}

const Categories = async ({ searchParams }: CategoriesProps) => {
  const { page } = (await searchParams) || {};
  const perPage = 10;
  const currentPage = Number(page) || 1;

  let categories: Category[];

  try {
    // Fetch all categories
    const allCategories = await fetcher<Category[]>('/coins/categories');

    // Calculate pagination
    const startIndex = (currentPage - 1) * perPage;
    categories = allCategories.slice(startIndex, startIndex + perPage);
  } catch (error) {
    console.error('Error fetching categories:', error);
    return <CategoriesFallback />;
  }

  // Same pagination logic as Coins
  const hasMorePages = categories.length === perPage;
  const estimatedTotalPages =
    currentPage >= 100 ? Math.ceil(currentPage / 100) * 100 + 100 : 100;

  const columns: DataTableColumn<Category>[] = [
    {
      header: 'Category',
      cellClassName: 'category-cell',
      cell: (category) => category.name,
    },
    {
      header: 'Top Gainers',
      cellClassName: 'top-gainers-cell',
      cell: (category) =>
        category.top_3_coins.map((coin) => (
          <Image src={coin} alt={coin} key={coin} width={28} height={28} />
        )),
    },
    {
      header: '24h Change',
      cellClassName: 'change-header-cell',
      cell: (category) => {
        const isTrendingUp = category.market_cap_change_24h > 0;

        return (
          <div
            className={cn(
              'change-cell',
              isTrendingUp ? 'text-green-500' : 'text-red-500'
            )}
          >
            <p className="flex gap-2 items-center">
              {formatPercentage(category.market_cap_change_24h)}
              {isTrendingUp ? (
                <TrendingUp width={16} height={16} />
              ) : (
                <TrendingDown width={16} height={16} />
              )}
            </p>
          </div>
        );
      },
    },
    {
      header: 'Market Cap',
      cellClassName: 'market-cap-cell',
      cell: (category) => formatCurrency(category.market_cap),
    },
    {
      header: '24h Volume',
      cellClassName: 'volume-cell',
      cell: (category) => formatCurrency(category.volume_24h),
    },
  ];

  return (
    <div>
      <div id="categories" className="custom-scroll-bar">
        <h4>Top Categories</h4>
        <DataTable
          columns={columns}
          data={categories}
          rowKey={(_, index) => index}
          tableClassName="mt-3"
        />
      </div>
      <div className="mt-4">
        <PaginationDemo
          currentPage={currentPage}
          totalPages={estimatedTotalPages}
          hasMorePages={hasMorePages}
          route="/"
        />
      </div>
    </div>
  );
};

export default Categories;
