import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel';
import { loadEnv } from 'vite';

// Make local `.env` values available to server routes during `astro dev`.
// On Vercel, real environment variables come from the project settings.
const fileEnv = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), '');
if (!process.env.GEMINI_API_KEY && fileEnv.GEMINI_API_KEY) {
  process.env.GEMINI_API_KEY = fileEnv.GEMINI_API_KEY;
}
if (!process.env.GEMINI_MODEL && fileEnv.GEMINI_MODEL) {
  process.env.GEMINI_MODEL = fileEnv.GEMINI_MODEL;
}

export default defineConfig({
  // Site stays static by default; only /api/* routes opt into on-demand
  // rendering with `export const prerender = false`.
  adapter: vercel(),
  integrations: [
    react(),
    tailwind({
      configFile: './tailwind.config.ts',
    }),
  ],
});
