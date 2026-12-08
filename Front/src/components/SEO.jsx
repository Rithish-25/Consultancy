import { useEffect } from 'react';
import {
  SITE_NAME,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  toAbsoluteUrl,
} from '../config/seo';

function upsertMeta(attrName, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Updates document title, meta description, robots, canonical URL,
 * Open Graph, Twitter Card tags, and JSON-LD structured data per route.
 */
const SEO = ({
  title,
  description = DEFAULT_DESCRIPTION,
  canonicalPath = '/',
  robots = 'index, follow',
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  structuredData = null,
}) => {
  const fullTitle = title ? `${title}` : SITE_NAME;
  const canonicalUrl = toAbsoluteUrl(canonicalPath);
  const absoluteImage = toAbsoluteUrl(ogImage);
  const schemaJson = structuredData ? JSON.stringify(structuredData) : null;

  useEffect(() => {
    document.title = fullTitle;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);
    upsertLink('canonical', canonicalUrl);

    // Open Graph
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', absoluteImage);
    upsertMeta('property', 'og:locale', 'en_IN');

    // Twitter / X Card
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', absoluteImage);

    // JSON-LD Structured Data
    const existingScripts = document.head.querySelectorAll(
      'script[data-seo-jsonld="true"]'
    );
    existingScripts.forEach((node) => node.remove());

    if (schemaJson) {
      const parsed = JSON.parse(schemaJson);
      const schemas = Array.isArray(parsed) ? parsed : [parsed];
      schemas.filter(Boolean).forEach((item) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-seo-jsonld', 'true');
        script.textContent = JSON.stringify(item);
        document.head.appendChild(script);
      });
    }

    return () => {
      document.head
        .querySelectorAll('script[data-seo-jsonld="true"]')
        .forEach((node) => node.remove());
    };
  }, [
    fullTitle,
    description,
    robots,
    canonicalUrl,
    ogType,
    absoluteImage,
    schemaJson,
  ]);

  return null;
};

export default SEO;
