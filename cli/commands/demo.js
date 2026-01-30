import chalk from 'chalk';
import inquirer from 'inquirer';
import { planCommand } from './plan.js';
import { delegateCommand } from './delegate.js';

export async function demoCommand() {
  console.log(chalk.bold.cyan('\n🎬 GitHub Copilot CLI /delegate Demo\n'));
  
  console.log(chalk.white('This demo will show you how to:\n'));
  console.log(`  ${chalk.green('1.')} Create an upgrade plan for Next.js 15 → 16`);
  console.log(`  ${chalk.green('2.')} Delegate the work to a cloud agent`);
  console.log(`  ${chalk.green('3.')} Stream real-time logs back to your terminal`);
  console.log(`  ${chalk.green('4.')} Review the completed work\n`);

  const { proceed } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'proceed',
      message: 'Ready to start the demo?',
      default: true
    }
  ]);

  if (!proceed) {
    console.log(chalk.yellow('\n👋 Demo cancelled\n'));
    return;
  }

  // Step 1: Plan
  console.log(chalk.bold.blue('\n' + '═'.repeat(60)));
  console.log(chalk.bold.blue('  STEP 1: Creating Upgrade Plan'));
  console.log(chalk.bold.blue('═'.repeat(60) + '\n'));
  
  await planCommand();
  
  await sleep(2000);

  const { continueToDelegate } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'continueToDelegate',
      message: 'Continue to delegation?',
      default: true
    }
  ]);

  if (!continueToDelegate) {
    console.log(chalk.yellow('\n✋ Stopping after plan creation\n'));
    return;
  }

  // Step 2: Delegate
  console.log(chalk.bold.blue('\n' + '═'.repeat(60)));
  console.log(chalk.bold.blue('  STEP 2: Delegating to Cloud Agent'));
  console.log(chalk.bold.blue('═'.repeat(60) + '\n'));

  await sleep(1000);
  await delegateCommand({ skipPlan: true });

  console.log(chalk.bold.green('\n✨ Demo complete!\n'));
  
  console.log(chalk.white('To learn more about GitHub Copilot CLI:\n'));
  console.log(`  ${chalk.blue('→')} Visit: ${chalk.underline('https://copilot.github.com')}`);
  console.log(`  ${chalk.blue('→')} Install: ${chalk.cyan('gh extension install github/copilot-cli')}`);
  console.log();
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
