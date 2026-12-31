import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  const { VITE_API_URL } = loadEnv(mode, process.cwd());
  const apiUrl = new URL(/^https?:\/\//i.test(VITE_API_URL) ? VITE_API_URL : 'http://localhost:5001/api');
  const apiPath = apiUrl.pathname.replace(/\/$/, '');

  return {
    plugins: [react(), tailwindcss()],
    server: {
      host: true,
      port: 5173,
      proxy: {
        '/api': {
          target: apiUrl.origin,
          changeOrigin: true,
          rewrite: path => path.replace(/^\/api(?=\/|$)/, apiPath),
        },
      },
    },
  };
});
