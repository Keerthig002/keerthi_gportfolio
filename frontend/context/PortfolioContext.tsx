import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { PortfolioPayload } from '../../shared/portfolio.ts';
import { fetchPortfolio } from '../api/portfolioClient.ts';
import { INITIAL_PORTFOLIO_DATA } from '../data/portfolioData.ts';

interface PortfolioContextValue {
  data: PortfolioPayload;
  loading: boolean;
}

const PortfolioContext = createContext<PortfolioContextValue>({
  data: INITIAL_PORTFOLIO_DATA,
  loading: false,
});

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PortfolioPayload>(INITIAL_PORTFOLIO_DATA);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    fetchPortfolio(controller.signal)
      .then((payload) => {
        setData(payload);
      })
      .catch(() => {
        // Keep bundled fallback snapshot if API is temporarily unreachable
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  return (
    <PortfolioContext.Provider value={{ data, loading }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): PortfolioContextValue {
  return useContext(PortfolioContext);
}
