// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { origin } from './src/lib/origin.mjs';

// https://astro.build/config
export default defineConfig({
	site: origin,
	trailingSlash: 'always',
	integrations: [
		sitemap({
			filter: (page) => !page.includes('/og/') && !/\/404(?:\.html|\/)?$/.test(page),
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
