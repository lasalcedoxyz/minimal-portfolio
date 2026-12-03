// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import mdx from '@astrojs/mdx';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [mdx(), react()],
  fonts: [
    {
      name: 'Inter',
      cssVariable: '--font-sans',
      provider: fontProviders.fontsource(),
      weights: [400, 600],
      subsets: ['latin'],
    },
    {
      name: 'Instrument Serif',
      cssVariable: '--font-heading',
      provider: fontProviders.fontsource(),
      weights: [400],
      subsets: ['latin'],
    },
  ]
});