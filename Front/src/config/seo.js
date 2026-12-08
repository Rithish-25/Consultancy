import { resolveImageUrl } from '../utils/imageUtils';

export const SITE_NAME = 'Canon Ball Fashions';
export const SITE_URL = (
  process.env.REACT_APP_SITE_URL || 'https://canonball-fashions.onrender.com'
).replace(/\/$/, '');

export const DEFAULT_DESCRIPTION =
  'Discover Canon Ball Fashions — curated premium apparel in cotton, silk, and modern fabrics for men, women, and kids. Craftsmanship and timeless elegance.';

export const DEFAULT_OG_IMAGE = `${SITE_URL}/home.webp`;

export function toAbsoluteUrl(path = '/') {
  if (!path) return SITE_URL;
  if (/^https?:\/\//i.test(path)) return path;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${cleanPath}`;
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo512.png`,
    description: DEFAULT_DESCRIPTION,
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/collections?category={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

export function buildProductSchema(product, pageUrl) {
  if (!product) return null;

  const numericPrice = String(product.price || '').replace(/[^0-9.]/g, '');
  const resolvedImg = resolveImageUrl(product.image);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.fullDescription || product.description,
    image: resolvedImg ? [toAbsoluteUrl(resolvedImg)] : undefined,
    category: product.category,
    brand: {
      '@type': 'Brand',
      name: SITE_NAME,
    },
    offers: {
      '@type': 'Offer',
      url: pageUrl,
      priceCurrency: 'INR',
      price: numericPrice || undefined,
      availability:
        product.stock === 0
          ? 'https://schema.org/OutOfStock'
          : 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
    },
  };

  if (product.material) {
    schema.material = product.material;
  }

  // Only emit AggregateRating and Review when genuine reviews exist
  if (product.numReviews > 0 && product.rating > 0) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: Number(product.rating).toFixed(1),
      reviewCount: product.numReviews,
    };

    if (Array.isArray(product.reviews) && product.reviews.length > 0) {
      schema.review = product.reviews.slice(0, 5).map((r) => ({
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: r.name || 'Customer',
        },
        datePublished: r.createdAt
          ? new Date(r.createdAt).toISOString().split('T')[0]
          : undefined,
        reviewRating: {
          '@type': 'Rating',
          ratingValue: r.rating,
          bestRating: 5,
          worstRating: 1,
        },
        reviewBody: r.comment || undefined,
      }));
    }
  }

  return schema;
}
