import esbuild from 'esbuild';
import fs from 'fs';
import path from 'path';

fs.mkdirSync('dist', { recursive: true });

await esbuild.build({
  entryPoints: ['src/main.js'],
  bundle: true,
  format: 'esm',
  minify: true,
  sourcemap: false,
  outfile: 'dist/bundle.js',
  target: ['es2020'],
});

const stat = fs.statSync('dist/bundle.js');
console.log(`[BUILD OK] dist/bundle.js (${(stat.size / 1024).toFixed(1)} KB)`);
