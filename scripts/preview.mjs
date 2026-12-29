// Shows the built site (/out) with the PHP blog: npm run build, then npm run preview
import { spawn } from 'node:child_process';

const php = process.env.PHP_PATH || (process.platform === 'win32' ? 'C:\\xampp\\php\\php.exe' : 'php');
const port = process.env.PORT || '3001';
console.log(`Open http://127.0.0.1:${port}`);
spawn(php, ['-S', `127.0.0.1:${port}`, '-t', 'out', 'scripts/preview-router.php'], { stdio: 'inherit' })
  .on('error', () => console.error('PHP was not found. Set PHP_PATH to your php.exe.'));
