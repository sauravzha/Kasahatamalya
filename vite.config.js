import { defineConfig } from 'vite';
import { resolve } from 'path';
import { pathToFileURL } from 'url';
import handlebars from 'vite-plugin-handlebars';

function apiDevServer() {
  const apiRoutes = {
    '/api/donate': resolve(__dirname, 'api/donate.js'),
    '/api/newsletter': resolve(__dirname, 'api/newsletter.js'),
    '/api/health': resolve(__dirname, 'api/health.js'),
  };

  return {
    name: 'api-dev-server',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const endpoint = apiRoutes[(req.url || '').split('?')[0]];
        if (endpoint) {
          let body = '';
          req.on('data', chunk => { body += chunk; });
          req.on('end', async () => {
            try {
              req.body = JSON.parse(body || '{}');
              const { default: handler } = await import(pathToFileURL(endpoint).href);
              await handler(req, res);
            } catch (err) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: err.message }));
            }
          });
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  root: './',
  plugins: [
    handlebars({
      partialDirectory: resolve(__dirname, 'partials'),
    }),
    apiDevServer(),
  ],
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        story: resolve(__dirname, 'story.html'),
        programs: resolve(__dirname, 'programs.html'),
        press: resolve(__dirname, 'press.html'),
        contact: resolve(__dirname, 'contact.html'),
        donate: resolve(__dirname, 'donate.html'),
        notfound: resolve(__dirname, '404.html'),
      },
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});
