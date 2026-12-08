/**
 * Normalizes image paths (including legacy Windows paths and JPG/PNG extensions
 * stored in MongoDB) to their optimized WebP equivalents.
 */
export function resolveImageUrl(src) {
  if (!src || typeof src !== 'string') return '';

  const trimmed = src.trim();
  if (!trimmed) return '';

  // External URLs: leave intact
  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith('data:')) {
    return trimmed;
  }

  // Normalize Windows backslashes and ensure leading slash for local paths
  let normalized = trimmed.replace(/\\/g, '/');
  if (!normalized.startsWith('/')) {
    normalized = `/${normalized}`;
  }

  // Map local raster images (/images/*.jpg|jpeg|png|bmp or /home.jpg) to .webp
  if (/^\/(images\/|home\.)/i.test(normalized)) {
    normalized = normalized.replace(/\.(jpe?g|png|bmp)$/i, '.webp');
  }

  return normalized;
}
