import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

function hideLegacyAdmin(server) {
  server.middlewares.use((request, response, next) => {
    let path;
    try {
      path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    } catch {
      response.statusCode = 400;
      response.end('Bad request');
      return;
    }
    if (path.toLowerCase().endsWith('/apex-master-admin.html')) {
      response.statusCode = 404;
      response.end('Not found');
      return;
    }
    next();
  });
}

export default defineConfig({
  plugins: [{
    name: 'exclude-legacy-admin',
    configureServer: hideLegacyAdmin,
    configurePreviewServer: hideLegacyAdmin
  }],
  build: {
    rolldownOptions: {
      input: ['index', 'trade', 'login', 'register'].map(page =>
        fileURLToPath(new URL(`./${page}.html`, import.meta.url))
      )
    }
  }
});
