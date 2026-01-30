import chalk from 'chalk';
import { createSpinner } from 'nanospinner';

const logMessages = [
  { delay: 800, message: '🤖 Initializing cloud agent...', type: 'info' },
  { delay: 600, message: '📂 Cloning repository to remote workspace...', type: 'info' },
  { delay: 1200, message: '✓ Repository cloned', type: 'success' },
  { delay: 500, message: '', type: 'separator' },
  { delay: 700, message: '🔍 Analyzing project structure...', type: 'info' },
  { delay: 900, message: '  → Found 23 files to analyze', type: 'detail' },
  { delay: 600, message: '  → Detected Next.js 15.5.11', type: 'detail' },
  { delay: 800, message: '✓ Analysis complete', type: 'success' },
  { delay: 500, message: '', type: 'separator' },
  { delay: 600, message: '📦 Updating dependencies...', type: 'info' },
  { delay: 1500, message: '  → Upgrading next: 15.5.11 → 16.0.0', type: 'detail' },
  { delay: 800, message: '  → Upgrading react: 18.3.1 → 19.2.0', type: 'detail' },
  { delay: 800, message: '  → Upgrading react-dom: 18.3.1 → 19.2.0', type: 'detail' },
  { delay: 2000, message: '  → Installing dependencies...', type: 'detail' },
  { delay: 1200, message: '✓ Dependencies updated', type: 'success' },
  { delay: 500, message: '', type: 'separator' },
  { delay: 700, message: '✏️  Migrating code for breaking changes...', type: 'info' },
  { delay: 1000, message: '  → Converting cookies() to async (2 files)', type: 'detail' },
  { delay: 800, message: '    • app/api/auth/route.js', type: 'file' },
  { delay: 600, message: '    • app/api/user/route.js', type: 'file' },
  { delay: 900, message: '  → Converting headers() to async (2 files)', type: 'detail' },
  { delay: 700, message: '    • app/api/auth/route.js', type: 'file' },
  { delay: 600, message: '    • middleware.js', type: 'file' },
  { delay: 1100, message: '  → Updating dynamic route params (2 files)', type: 'detail' },
  { delay: 700, message: '    • app/blog/[slug]/page.js', type: 'file' },
  { delay: 600, message: '    • app/product/[id]/page.js', type: 'file' },
  { delay: 900, message: '  → Updating searchParams usage (2 files)', type: 'detail' },
  { delay: 700, message: '    • app/search/page.js', type: 'file' },
  { delay: 600, message: '    • app/shop/page.js', type: 'file' },
  { delay: 1000, message: '  → Updating Image components (2 files)', type: 'detail' },
  { delay: 1200, message: '  → Updating fetch caching behavior (3 files)', type: 'detail' },
  { delay: 1000, message: '✓ Code migration complete (12 files modified)', type: 'success' },
  { delay: 500, message: '', type: 'separator' },
  { delay: 700, message: '🔨 Building application...', type: 'info' },
  { delay: 2500, message: '  → Running next build...', type: 'detail' },
  { delay: 1800, message: '  → Compiled successfully', type: 'detail' },
  { delay: 800, message: '✓ Build successful', type: 'success' },
  { delay: 500, message: '', type: 'separator' },
  { delay: 700, message: '🧪 Running tests...', type: 'info' },
  { delay: 1200, message: '  → Running unit tests...', type: 'detail' },
  { delay: 2000, message: '    ✓ 24 tests passed', type: 'detail' },
  { delay: 1000, message: '  → Starting Playwright...', type: 'detail' },
  { delay: 2500, message: '    ✓ Running 8 tests using 4 workers', type: 'detail' },
  { delay: 3000, message: '    ✓ 8 passed (12.3s)', type: 'detail' },
  { delay: 800, message: '✓ All tests passed', type: 'success' },
  { delay: 500, message: '', type: 'separator' },
  { delay: 700, message: '📝 Committing changes...', type: 'info' },
  { delay: 1000, message: '  → Creating branch: upgrade/nextjs-16', type: 'detail' },
  { delay: 800, message: '  → Staging 12 modified files', type: 'detail' },
  { delay: 900, message: '  → Creating commit', type: 'detail' },
  { delay: 1000, message: '✓ Changes committed', type: 'success' },
  { delay: 500, message: '', type: 'separator' },
  { delay: 700, message: '🚀 Creating pull request...', type: 'info' },
  { delay: 1200, message: '  → Pushing to remote...', type: 'detail' },
  { delay: 1500, message: '  → Creating PR on GitHub...', type: 'detail' },
  { delay: 1000, message: '  → Adding labels: upgrade, automated', type: 'detail' },
  { delay: 800, message: '✓ Pull request created: #6', type: 'success' },
];

export async function streamLogs() {
  for (const log of logMessages) {
    await sleep(log.delay);

    switch (log.type) {
      case 'success':
        console.log(chalk.green(log.message));
        break;
      case 'info':
        console.log(chalk.cyan(log.message));
        break;
      case 'detail':
        console.log(chalk.gray(log.message));
        break;
      case 'file':
        console.log(chalk.blue(log.message));
        break;
      case 'separator':
        // Empty line
        console.log();
        break;
      default:
        console.log(log.message);
    }
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
