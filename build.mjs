import fs from 'node:fs';
import { execSync } from 'node:child_process';

const coreFiles = [
  'src/js/01-state-and-catalog.js',
  'src/js/02-product-and-cart.js',
  'src/js/03-cloud-sync-and-account.js',
  'src/js/04-ui-and-enhancements.js',
  'src/js/05-rail-polish-and-sw.js',
  'src/js/07-google-auth.js',
];

const coreJoined = coreFiles.map(f => fs.readFileSync(f, 'utf8').trim()).join(';\n') + ';\n';
fs.writeFileSync('trendab-core.js', coreJoined);

const extrasSrc = fs.readFileSync('src/js/06-extras-ai-visual.js', 'utf8');
fs.writeFileSync('trendab-extras.js', extrasSrc);

try {
  execSync('terser trendab-core.js --compress passes=2,dead_code=true,drop_debugger=true --mangle --format comments=false -o trendab-core.js', { stdio: 'inherit' });
  execSync('terser trendab-extras.js --compress passes=2,dead_code=true,drop_debugger=true --mangle --format comments=false -o trendab-extras.js', { stdio: 'inherit' });
} catch {
  console.log('Note: terser not installed; using unminified bundles.');
}

const cssSrc = fs.readFileSync('src/css/01-core.css', 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/[ \t\r\n]+/g, ' ')
  .replace(/\s*([{};:,>~])\s*/g, '$1')
  .replace(/;}/g, '}')
  .trim();
fs.writeFileSync('trendab-core.css', cssSrc);

console.log('Built ultra-lean trendab-core.js, trendab-extras.js, and trendab-core.css!');
