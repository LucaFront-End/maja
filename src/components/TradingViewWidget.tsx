import React, { memo, useEffect, useRef } from 'react';
import type { Lang } from '../data/majaData';

interface TradingViewWidgetProps {
  symbol: string;
  lang: Lang;
}

/**
 * Official TradingView Advanced Chart embed via embed-widget-advanced-chart.js.
 * Configured with exact NYMEX Polymer Futures (PPP1!, HPE1!, LPE1!), ZCE PET (PR1!),
 * NYMEX WTI Feedstock (CL1!), and FX:USDMXN so prices & symbols match 100%.
 */
export const TradingViewWidget: React.FC<TradingViewWidgetProps> = memo(({ symbol, lang }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    el.innerHTML = '';

    const widgetDiv = document.createElement('div');
    widgetDiv.className = 'tradingview-widget-container__widget';
    widgetDiv.style.height = '100%';
    widgetDiv.style.width = '100%';
    el.appendChild(widgetDiv);

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol,
      interval: 'D',
      timezone: 'America/Chicago',
      theme: 'light',
      style: '3',
      locale: lang === 'es' ? 'es' : 'en',
      backgroundColor: 'rgba(255, 255, 255, 1)',
      gridColor: 'rgba(13, 15, 18, 0.04)',
      hide_side_toolbar: false,
      allow_symbol_change: true,
      watchlist: [
        'NYMEX:PPP1!',
        'NYMEX:HPE1!',
        'NYMEX:LPE1!',
        'ZCE:PR1!',
        'NYMEX:CL1!',
        'FX:USDMXN',
      ],
      calendar: false,
      support_host: 'https://www.tradingview.com',
    });

    el.appendChild(script);

    return () => {
      el.innerHTML = '';
    };
  }, [symbol, lang]);

  return (
    <div
      ref={containerRef}
      className="tradingview-widget-container w-full h-full"
      style={{ height: '400px', width: '100%' }}
    />
  );
});

TradingViewWidget.displayName = 'TradingViewWidget';
