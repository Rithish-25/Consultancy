import { render, screen } from '@testing-library/react';
import App from './App';
import { resolveImageUrl } from './utils/imageUtils';
import { buildProductSchema, toAbsoluteUrl } from './config/seo';

test('renders Canon Ball Fashions homepage with SEO metadata and WebP images', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /elevate your style/i })).toBeInTheDocument();
  expect(document.title).toMatch(/Canon Ball Fashions/i);
  expect(toAbsoluteUrl('/')).toMatch(/^https:\/\//);

  const featureImg = screen.getByAltText(/premier breathable cotton/i);
  expect(featureImg).toHaveAttribute('src', '/images/cotton.webp');
});

test('resolveImageUrl normalizes legacy Windows and JPG paths to WebP', () => {
  expect(resolveImageUrl('\\images\\shirt.jpg')).toBe('/images/shirt.webp');
  expect(resolveImageUrl('/images/saree.jpeg')).toBe('/images/saree.webp');
  expect(resolveImageUrl('images/cotton.png')).toBe('/images/cotton.webp');
  expect(resolveImageUrl('https://example.com/photo.jpg')).toBe('https://example.com/photo.jpg');
});

test('buildProductSchema omits aggregateRating when no reviews exist and includes it when present', () => {
  const noReviewProduct = {
    _id: '123',
    name: 'Classic Cotton Shirt',
    category: 'Men',
    price: '999',
    stock: 5,
    description: 'Handcrafted cotton shirt',
    image: '/images/shirt.jpg',
    numReviews: 0,
    rating: 0,
  };
  const schema1 = buildProductSchema(noReviewProduct, 'https://canonball-fashions.onrender.com/collections/123');
  expect(schema1['@type']).toBe('Product');
  expect(schema1.image).toEqual(['https://canonball-fashions.onrender.com/images/shirt.webp']);
  expect(schema1.aggregateRating).toBeUndefined();

  const reviewedProduct = {
    ...noReviewProduct,
    numReviews: 2,
    rating: 4.5,
    reviews: [{ name: 'Asha', rating: 5, comment: 'Great fit', createdAt: '2026-01-01T00:00:00Z' }],
  };
  const schema2 = buildProductSchema(reviewedProduct, 'https://canonball-fashions.onrender.com/collections/123');
  expect(schema2.aggregateRating.ratingValue).toBe('4.5');
  expect(schema2.aggregateRating.reviewCount).toBe(2);
  expect(schema2.review).toHaveLength(1);
});
