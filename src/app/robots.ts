import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/config/site';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = `https://${SITE_CONFIG.displayDomain}`;

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // /kanonisk/ er den interne ruten som svarer 301 fra gamle CUID-adresser.
        // Den skal aldri indekseres; den er en omdirigering, ikke et mål.
        disallow: ['/api/', '/kanonisk/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
