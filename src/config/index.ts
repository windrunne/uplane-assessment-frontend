// Environment configuration
const isDev = import.meta.env.DEV;

export const config = {
  apiBaseUrl: import.meta.env.VITE_API_URL || (isDev ? '/api' : '/api'),
  isProduction: import.meta.env.PROD,
};

/**
 * Get the full URL for an image
 */
export function getImageFullUrl(imageId: string): string {
  if (config.isProduction) {
    // In production, use the current origin
    return `${window.location.origin}/api/images/${imageId}`;
  }
  // In development, the proxy handles it
  return `${window.location.origin}/api/images/${imageId}`;
}

