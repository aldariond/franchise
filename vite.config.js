import {defineConfig} from 'vite';
// src.js uses top-level await, so the build target must be esnext.
export default defineConfig({build:{target:'esnext'},esbuild:{target:'esnext'}});
