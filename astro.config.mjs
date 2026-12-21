// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://geturtext.com',
	integrations: [sitemap()],
	fonts: [
		{
			// For the counts. It stands in for New York, the serif the app sets its totals in.
			provider: fontProviders.google(),
			name: 'Newsreader',
			cssVariable: '--font-count',
			weights: [400],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['ui-serif', 'Georgia', 'serif'],
			options: { experimental: { variableAxis: { opsz: [['6', '72']] } } },
		},
	],
});
