import { useEffect } from 'react';
import { brandConfig } from '../config/brand';
import type { ConsentChoice } from '../config/consent';

interface AnalyticsManagerProps {
  consent: ConsentChoice;
}

/**
 * Loads GA4 or Meta Pixel ONLY when valid IDs are configured AND the visitor
 * explicitly accepted optional analytics/marketing cookies.
 */
export function AnalyticsManager({ consent }: AnalyticsManagerProps) {
  useEffect(() => {
    if (consent !== 'accepted') return;

    const { ga4MeasurementId, metaPixelId } = brandConfig.analytics;

    if (ga4MeasurementId && !document.getElementById('ga4-script')) {
      const gtagScript = document.createElement('script');
      gtagScript.id = 'ga4-script';
      gtagScript.async = true;
      gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4MeasurementId)}`;
      document.head.appendChild(gtagScript);

      const inlineScript = document.createElement('script');
      inlineScript.id = 'ga4-inline';
      inlineScript.textContent = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', ${JSON.stringify(ga4MeasurementId)});
      `;
      document.head.appendChild(inlineScript);
    }

    if (metaPixelId && !document.getElementById('meta-pixel-script')) {
      const pixelScript = document.createElement('script');
      pixelScript.id = 'meta-pixel-script';
      pixelScript.textContent = `
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', ${JSON.stringify(metaPixelId)});
        fbq('track', 'PageView');
      `;
      document.head.appendChild(pixelScript);
    }
  }, [consent]);

  return null;
}
