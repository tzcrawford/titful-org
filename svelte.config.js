import adapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const config = {
    preprocess: vitePreprocess(),

    compilerOptions: {
        // Svelte 5 syntax only in the site's own files. Libraries in node_modules
        // keep whatever mode they were written for, so they get no forced setting.
        runes: ({ filename }) => (filename.split(/[\\/]/).includes('node_modules') ? undefined : true)
    },

    kit: {
        adapter: adapter()
    }
};

export default config;
