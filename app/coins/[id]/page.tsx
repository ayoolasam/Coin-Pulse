'use-client';
import { fetcher } from '@/lib/coingecko.actions';
import { formatCurrency } from '@/lib/utils';
import { CoinDetailsData, NextPageProps } from '@/types';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import React from 'react';
import Image from 'next/image';
import Converter from '@/components/Converter';

const Page = async ({ params }: NextPageProps) => {
  const { id } = await params;

  const coinData = await fetcher<CoinDetailsData>(`/coins/${id}`, {
    dex_pair_format: 'contract_address',
  });

  const coinDetails = [
    {
      label: 'Market Cap',
      value: formatCurrency(coinData.market_data.market_cap.usd),
    },
    {
      label: 'Market Cap Rank',
      value: `#${coinData.market_cap_rank}`,
    },
    {
      label: 'Total Volume',
      value: formatCurrency(coinData.market_data.total_volume.usd),
    },
    {
      label: 'Website',
      link: coinData.links.homepage?.[0],
      linkText: 'Official Website',
    },
    {
      label: 'Explorer',
      link: coinData.links.blockchain_site?.[0],
      linkText: 'Blockchain Explorer',
    },
    {
      label: 'Community',
      link: coinData.links.subreddit_url,
      linkText: 'Subreddit',
    },
  ];

  return (
    <main id="coin-details-page">
      <section className="primary">
        <div id="coin-header">
          <div className="info">
            <Image
              src={coinData.image.large}
              alt={coinData.name}
              width={56}
              height={56}
            />

            <h3>
              {coinData.name}{' '}
              <span className="uppercase text-purple-100 text-base">
                ({coinData.symbol})
              </span>
            </h3>
          </div>

          <div className="price-row">
            <h1>{formatCurrency(coinData.market_data.current_price.usd)}</h1>
          </div>
        </div>
      </section>

      <section className="secondary">
        <Converter
          symbol={coinData.symbol}
          icon={coinData.image.small}
          priceList={coinData.market_data.current_price}
        />

        <div className="details">
          <h4>Coin Details</h4>

          <ul className="details-grid">
            {coinDetails.map(({ label, value, link, linkText }, index) => (
              <li key={index}>
                <p className="label">{label}</p>

                {link ? (
                  <div className="link">
                    <Link href={link} target="_blank" rel="noopener noreferrer">
                      {linkText ?? label}
                    </Link>
                    <ArrowUpRight size={16} />
                  </div>
                ) : (
                  <p className="text-base font-medium">{value}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
};

export default Page;
