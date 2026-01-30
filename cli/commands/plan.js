import chalk from 'chalk';
import ora from 'ora';
import boxen from 'boxen';
import { createSpinner } from 'nanospinner';
import { readFile } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export async function planCommand() {
  console.log(chalk.bold('\n📋 Creating upgrade plan for Next.js 15 → 16\n'));

  // Step 1: Analyze project
  const analyzeSpinner = createSpinner('Analyzing project structure...').start();
  await sleep(1500);
  analyzeSpinner.success({ text: 'Project analyzed' });

  // Step 2: Detect current version
  const versionSpinner = createSpinner('Detecting Next.js version...').start();
  await sleep(1000);
  versionSpinner.success({ text: 'Found Next.js 15.5.11' });

  // Step 3: Identify breaking changes
  const changesSpinner = createSpinner('Identifying breaking changes...').start();
  await sleep(2000);
  changesSpinner.success({ text: 'Found 12 breaking changes' });

  // Step 4: Generate migration plan
  const planSpinner = createSpinner('Generating migration plan...').start();
  await sleep(1500);
  planSpinner.success({ text: 'Migration plan created' });

  // Load and display the plan
  const planPath = join(__dirname, '..', 'data', 'migration-plan.json');
  const planData = JSON.parse(await readFile(planPath, 'utf-8'));

  console.log('\n' + chalk.bold.green('✅ Migration Plan Ready\n'));

  // Display plan overview
  console.log(boxen(
    chalk.bold('Next.js 15.5.11 → 16.0.0 Upgrade Plan\n\n') +
    chalk.gray('Estimated time: ') + chalk.cyan('15-20 minutes\n') +
    chalk.gray('Complexity: ') + chalk.yellow('Medium\n') +
    chalk.gray('Breaking changes: ') + chalk.red('12\n') +
    chalk.gray('Files affected: ') + chalk.blue('23 files'),
    {
      padding: 1,
      margin: 1,
      borderStyle: 'round',
      borderColor: 'cyan'
    }
  ));

  // Display steps
  console.log(chalk.bold('\n📝 Migration Steps:\n'));
  planData.steps.forEach((step, index) => {
    const icon = step.type === 'dependency' ? '📦' : 
                 step.type === 'code' ? '✏️' : 
                 step.type === 'test' ? '🧪' : '📝';
    console.log(`  ${icon} ${chalk.bold(`${index + 1}.`)} ${step.description}`);
    if (step.files && step.files.length > 0) {
      console.log(chalk.gray(`     Files: ${step.files.join(', ')}`));
    }
  });

  // Display breaking changes
  console.log(chalk.bold('\n⚠️  Key Breaking Changes:\n'));
  planData.breakingChanges.forEach((change, index) => {
    console.log(`  ${chalk.red('●')} ${change}`);
  });

  // Next steps
  console.log('\n' + boxen(
    chalk.bold.cyan('Next Steps:\n\n') +
    chalk.white('To execute this plan locally:\n') +
    chalk.gray('  $ npm run upgrade\n\n') +
    chalk.white('To delegate to cloud agent:\n') +
    chalk.green('  $ npm run delegate') +
    chalk.gray('  (or: copilot-demo delegate)'),
    {
      padding: 1,
      margin: { top: 1, bottom: 1 },
      borderStyle: 'round',
      borderColor: 'green'
    }
  ));
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
