import { readdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';

const vendorRoot = new URL('../vendor/', import.meta.url);
const libraries = [
  ['kity/kity.formula.min.js', 'lib/kity.formula.min.js'],
  ['kityformula-render/kity-formula-render.all.min.js', 'lib/kity-formula-render.all.min.js'],
];
const fonts = readdirSync(new URL('kityformula-render/resource/', vendorRoot))
  .filter((file) => file.endsWith('.woff'))
  .sort()
  .map((file) => ['kityformula-render/resource/' + file, 'resource/' + file]);

export const vendorAssets = [...libraries, ...fonts].map(([source, fileName]) => ({
  source: new URL(source, vendorRoot),
  fileName,
}));

export default function vendorAssetPlugin() {
  const assets = new Map(vendorAssets.map((asset) => [asset.fileName, asset]));

  return {
    name: 'parser-vendor-assets',
    configureServer(server) {
      const base = server.config.base;
      server.middlewares.use(async (request, response, next) => {
        const pathname = new URL(request.url, 'http://localhost').pathname;
        if (!pathname.startsWith(base)) return next();
        const asset = assets.get(pathname.slice(base.length));
        if (!asset) return next();

        try {
          const content = await readFile(asset.source);
          response.setHeader(
            'Content-Type',
            asset.fileName.endsWith('.woff') ? 'font/woff' : 'text/javascript; charset=utf-8',
          );
          response.setHeader('Cache-Control', 'no-cache');
          response.end(content);
        } catch (error) {
          next(error);
        }
      });
    },
    async generateBundle() {
      for (const asset of vendorAssets) {
        this.emitFile({
          type: 'asset',
          fileName: asset.fileName,
          source: await readFile(asset.source),
        });
      }
    },
  };
}
