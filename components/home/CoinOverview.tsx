import { fetcher } from '@/lib/coingecko.actions';
import { formatCurrency } from '@/lib/utils';
import { CoinDetailsData, OHLCData } from '@/types';
import React from 'react';
import Image from 'next/image';
import { CoinOverviewFallback } from './fallback';
import CandleStickChart from '../CandleStickChart';

const CoinOverview = async () => {
  try {
    const [coin] = await Promise.all([
      fetcher<CoinDetailsData>('/coins/bitcoin', {
        dex_pair_format: 'symbol',
      }),
    ]);

    return (
      <div id="coin-overview">
        <CandleStickChart coinId={coin.id}>
          <div className="header pt-2">
            <Image
              src={coin.image.large}
              alt={coin.name}
              width={56}
              height={56}
            />
            <div className="info">
              <p>
                {coin.name} / {coin.symbol.toUpperCase()}
              </p>
              <h1>{formatCurrency(coin.market_data.current_price.usd)}</h1>
            </div>
          </div>
        </CandleStickChart>
      </div>
    );
  } catch (error) {
    console.error('Error fetching coin overview:', error);
    return <CoinOverviewFallback />;
  }
};

export default CoinOverview;
