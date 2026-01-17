import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    // proxy: {
    //   '/api': {
    //     target: 'https://danhensin.app.n8n.cloud',
    //     changeOrigin: true,
    //     rewrite: (path) => {
    //       // In development, proxy directly to n8n webhook
    //       if (path === '/api/submit-form') {
    //         return '/webhook/df6d7c8b-3e62-4d1c-a876-cfeb69bc84e9';
    //       }
    //       return path;
    //     },
    //     configure: (proxy, _options) => {
    //       proxy.on('proxyReq', (proxyReq, req, res) => {
    //         // Handle CORS for development
    //         if (req.method === 'OPTIONS') {
    //           res.writeHead(200, {
    //             'Access-Control-Allow-Origin': '*',
    //             'Access-Control-Allow-Methods': 'POST, OPTIONS',
    //             'Access-Control-Allow-Headers': 'Content-Type',
    //           });
    //           res.end();
    //           return;
    //         }
    //         // Ensure Content-Type is set for POST requests
    //         if (req.method === 'POST' && req.headers['content-type']) {
    //           proxyReq.setHeader('Content-Type', req.headers['content-type']);
    //         }
    //       });
    //       proxy.on('error', (err, req, res) => {
    //         console.error('Proxy error:', err);
    //       });
    //     },
    //   },
    // },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
