import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  type?: 'website' | 'article';
  breadcrumbs?: Array<{ label: string; href: string }>;
}

export default function SEO({
  title,
  description,
  keywords,
  canonicalUrl,
  ogImage = '/og-image.jpg',
  type = 'website',
  breadcrumbs,
}: SEOProps) {
  const location = useLocation();
  const siteUrl = 'https://ksph.eu';
  const fullCanonicalUrl = canonicalUrl || `${siteUrl}${location.pathname}`;

  useEffect(() => {
    // Update document title
    document.title = `${title} | KSPH`;

    // Update or create meta tags
    const updateMeta = (name: string, content: string, property = false) => {
      const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let meta = document.querySelector(selector) as HTMLMetaElement;

      if (!meta) {
        meta = document.createElement('meta');
        if (property) {
          meta.setAttribute('property', name);
        } else {
          meta.setAttribute('name', name);
        }
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // Basic meta tags
    updateMeta('description', description);
    if (keywords) {
      updateMeta('keywords', keywords);
    }

    // Open Graph
    updateMeta('og:title', `${title} | KSPH`, true);
    updateMeta('og:description', description, true);
    updateMeta('og:type', type, true);
    updateMeta('og:url', fullCanonicalUrl, true);
    updateMeta('og:image', `${siteUrl}${ogImage}`, true);
    updateMeta('og:site_name', 'KSPH', true);

    // Twitter Card
    updateMeta('twitter:card', 'summary_large_image');
    updateMeta('twitter:title', `${title} | KSPH`);
    updateMeta('twitter:description', description);
    updateMeta('twitter:image', `${siteUrl}${ogImage}`);

    // Canonical URL
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', fullCanonicalUrl);

    // Add Schema.org structured data
    const existingSchema = document.getElementById('schema-org');
    const schemaData = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'KSPH',
      description: description,
      url: fullCanonicalUrl,
      logo: `${siteUrl}/logo.png`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Musterstraße 1',
        addressLocality: 'Römerberg',
        postalCode: '67112',
        addressCountry: 'DE',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+49-000-000-000',
        contactType: 'customer service',
      },
      sameAs: [
        'https://linkedin.com/company/ksph',
        'https://facebook.com/ksph',
      ],
    };

    if (breadcrumbs && breadcrumbs.length > 0) {
      const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.label,
          item: `${siteUrl}${crumb.href}`,
        })),
      };
      const combinedSchema = [schemaData, breadcrumbSchema];
      if (existingSchema) {
        existingSchema.textContent = JSON.stringify(combinedSchema);
      } else {
        const script = document.createElement('script');
        script.id = 'schema-org';
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(combinedSchema);
        document.head.appendChild(script);
      }
    } else {
      if (existingSchema) {
        existingSchema.textContent = JSON.stringify(schemaData);
      } else {
        const script = document.createElement('script');
        script.id = 'schema-org';
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(schemaData);
        document.head.appendChild(script);
      }
    }

    return () => {
      // Cleanup schema script
      const schema = document.getElementById('schema-org');
      if (schema) schema.remove();
    };
  }, [title, description, keywords, fullCanonicalUrl, ogImage, type, breadcrumbs]);

  return null;
}
