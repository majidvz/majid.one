import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.handle,
    description: site.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#fbfafc',
    theme_color: '#1c1c1e',
  };
}
