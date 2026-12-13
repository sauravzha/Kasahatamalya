import { defineConfig, loadEnv } from 'vite';
import { resolve } from 'path';
import { statSync } from 'fs';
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
          let bytes = 0;
          let aborted = false;
          req.on('data', chunk => {
            bytes += chunk.length;
            if (bytes > 16384 && !aborted) {
              aborted = true;
              res.statusCode = 413;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: 'Payload too large.' }));
              req.destroy();
              return;
            }
            if (!aborted) body += chunk;
          });
          req.on('end', async () => {
            if (aborted) return;
            try {
              req.body = JSON.parse(body || '{}');
              const mtime = statSync(endpoint).mtimeMs;
              const { default: handler } = await import(`${pathToFileURL(endpoint).href}?t=${mtime}`);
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

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  for (const key of [
    'DONATION_ADMIN_EMAIL',
    'NEWSLETTER_ADMIN_EMAIL',
    'DONATION_TOKEN_SECRET',
    'RESEND_API_KEY',
    'RESEND_FROM',
    'SMTP_HOST',
    'SMTP_PORT',
    'SMTP_USER',
    'SMTP_PASS',
    'SMTP_FROM',
  ]) {
    if (env[key] && !process.env[key]) {
      process.env[key] = env[key];
    }
  }

  return {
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
  };
});
