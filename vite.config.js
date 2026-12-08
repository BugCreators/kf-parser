import { defineConfig } from 'vite';
import vendorAssetPlugin from './scripts/vendor-assets.mjs';

export default defineConfig(({ mode }) => ({
  base: './',
  publicDir: false,
  plugins: [vendorAssetPlugin()],
  build: {
    target: 'chrome86',
    cssTarget: 'chrome86',
    ...(mode === 'library'
      ? {
          copyPublicDir: false,
          emptyOutDir: false,
          lib: { entry: 'src/index.js' },
          rolldownOptions: {
            output: [
              { format: 'es', entryFileNames: 'kityformula-parser.js' },
              {
                format: 'iife',
                name: 'KityFormulaParser',
                entryFileNames: 'kity-formula-parser.all.min.js',
              },
              {
                format: 'iife',
                name: 'KityFormulaParser',
                entryFileNames: 'kity-formula-parser.all.js',
                minify: 'dce-only',
              },
            ],
          },
        }
      : {
          rolldownOptions: {
            input: { main: 'index.html', examples: 'examples.html', characters: 'char.html' },
          },
        }),
  },
}));
