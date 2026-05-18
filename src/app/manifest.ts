import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'VORA Super App',
    short_name: 'VORA',
    description: 'The ultimate spatial e-commerce and crypto super app.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F3F0FF',
    theme_color: '#7000FF',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
