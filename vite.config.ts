import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({ plugins: [react()], build: { lib: { entry: { 'run-ui': 'src/index.ts', tokens: 'src/tokens.ts' }, formats: ['es'] }, rollupOptions: { external: ['react', 'react/jsx-runtime'] } } });
