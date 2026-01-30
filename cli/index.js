#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import figlet from 'figlet';
import gradient from 'gradient-string';
import { planCommand } from './commands/plan.js';
import { delegateCommand } from './commands/delegate.js';
import { demoCommand } from './commands/demo.js';

const program = new Command();

// Display banner
console.log(
  gradient.pastel.multiline(
    figlet.textSync('Copilot Demo', {
      font: 'Standard',
      horizontalLayout: 'default'
    })
  )
);

console.log(chalk.cyan('\n🤖 GitHub Copilot CLI /delegate Demo\n'));

program
  .name('copilot-demo')
  .description('Demo of GitHub Copilot CLI /delegate command')
  .version('1.0.0');

program
  .command('plan')
  .description('Create an upgrade plan for Next.js 15 → 16')
  .action(planCommand);

program
  .command('delegate')
  .description('Delegate the upgrade work to a cloud agent')
  .option('-s, --skip-plan', 'Skip plan generation and start delegation')
  .action(delegateCommand);

program
  .command('demo')
  .description('Run the full demo flow (plan + delegate)')
  .action(demoCommand);

program.parse(process.argv);

// Show help if no command provided
if (!process.argv.slice(2).length) {
  program.outputHelp();
}
