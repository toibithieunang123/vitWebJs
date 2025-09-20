import adapter from '@sveltejs/adapter-auto';
import { mdsvex } from 'mdsvex';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	extensions: ['.svelte', '.svx'], // enable both Svelte & mdsvex

	preprocess: [mdsvex({
		extensions: ['.svx'] // mdsvex only runs on .svx files
	})],

	kit: {
		adapter: adapter()
	}
};

export default config;
