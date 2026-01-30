import chalk from 'chalk';
import boxen from 'boxen';
import Table from 'cli-table3';

export async function showCompletion() {
  await sleep(1000);

  console.log('\n' + chalk.green('═'.repeat(60)));
  console.log(chalk.bold.green('  ✅ UPGRADE COMPLETE'));
  console.log(chalk.green('═'.repeat(60)) + '\n');

  // Summary table
  const table = new Table({
    head: [chalk.cyan('Metric'), chalk.cyan('Value')],
    colWidths: [30, 30],
    style: {
      head: [],
      border: ['gray']
    }
  });

  table.push(
    ['Time elapsed', chalk.green('3m 42s')],
    ['Files modified', chalk.blue('12 files')],
    ['Lines changed', chalk.yellow('+156 -98')],
    ['Tests run', chalk.green('32 passed')],
    ['Build status', chalk.green('✓ Success')],
    ['Pull request', chalk.magenta('#6')]
  );

  console.log(table.toString());

  // Breaking changes applied
  console.log('\n' + chalk.bold('⚙️  Breaking Changes Applied:\n'));
  const changes = [
    'Converted cookies() to async/await (2 files)',
    'Converted headers() to async/await (2 files)',
    'Updated dynamic route params to async (2 files)',
    'Updated searchParams to async (2 files)',
    'Updated Image component defaults (2 files)',
    'Updated fetch caching behavior (3 files)'
  ];

  changes.forEach(change => {
    console.log(`  ${chalk.green('✓')} ${change}`);
  });

  // Pull request details
  console.log('\n' + boxen(
    chalk.bold.cyan('📋 Pull Request Created\n\n') +
    chalk.white('Title: ') + chalk.bold('Upgrade to Next.js 16.0.0\n') +
    chalk.white('Branch: ') + chalk.yellow('upgrade/nextjs-16\n') +
    chalk.white('Number: ') + chalk.magenta('#6\n') +
    chalk.white('Status: ') + chalk.green('✓ All checks passing\n') +
    chalk.white('Labels: ') + chalk.blue('upgrade, automated\n\n') +
    chalk.white('View PR:\n') +
    chalk.underline.blue('https://github.com/your-org/nextjs-app/pull/6\n\n') +
    chalk.gray('Agent session:\n') +
    chalk.underline.gray('https://github.com/your-org/nextjs-app/agents/gh-agent-abc123'),
    {
      padding: 1,
      margin: 1,
      borderStyle: 'round',
      borderColor: 'green'
    }
  ));

  // Next steps
  console.log(chalk.bold('\n📝 Next Steps:\n'));
  console.log(`  ${chalk.cyan('1.')} Review the pull request changes`);
  console.log(`  ${chalk.cyan('2.')} Run additional manual tests if needed`);
  console.log(`  ${chalk.cyan('3.')} Request peer review`);
  console.log(`  ${chalk.cyan('4.')} Merge when ready\n`);

  console.log(chalk.bold.green('🎉 You continued working locally while this happened!\n'));
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
