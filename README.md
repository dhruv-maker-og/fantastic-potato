# GitHub Copilot CLI `/delegate` Demo

A demonstration showcasing GitHub Copilot CLI's `/delegate` command for offloading heavy tasks to cloud-based agents.

## 🎯 What This Demo Shows

This demo replicates the developer experience of using GitHub Copilot CLI to:
- **Plan** a Next.js 15 → 16 upgrade
- **Delegate** the work to a cloud agent
- **Stream** real-time logs back to your terminal
- **Continue working** locally while the agent works remotely
- **View results** with an auto-created pull request

## 🚀 Quick Start

### Installation

```bash
# Install dependencies
npm install

# Optional: Install the sample Next.js app dependencies
npm run install:sample
```

### Running the Demo

#### Full Demo Flow
```bash
npm run demo
```

#### Step-by-Step

1. **Create an upgrade plan:**
```bash
npm run plan
```

2. **Delegate to cloud agent:**
```bash
npm run delegate
```

## 📁 Project Structure

```
copilot-delegate-demo/
├── cli/                    # CLI tool implementation
│   ├── index.js           # Main entry point
│   ├── commands/          # Command implementations
│   │   ├── plan.js        # Plan generation
│   │   ├── delegate.js    # Delegate command
│   │   └── demo.js        # Full demo flow
│   ├── lib/              # Shared utilities
│   │   ├── streaming.js   # Log streaming simulation
│   │   ├── agent.js       # Mock agent executor
│   │   └── ui.js          # Terminal UI helpers
│   └── data/             # Static data
│       └── migration-plan.json
├── sample-nextjs15-app/   # Sample Next.js 15 app
│   ├── app/              # Next.js app directory
│   ├── components/       # React components
│   └── tests/            # Playwright tests
├── agent-view/           # Mock GitHub agent UI
│   └── session.html      # Session view mockup
└── README.md
```

## 🎬 Demo Script

Follow this narrative to demonstrate the feature:

### Scene 1: Setup (30 seconds)
"I have a Next.js 15 application that needs upgrading to version 16. Let me show you the current version..."

### Scene 2: Create Plan (30 seconds)
```bash
npm run plan
```
"GitHub Copilot CLI analyzes my codebase and creates a detailed upgrade plan..."

### Scene 3: Delegate Work (2-3 minutes)
```bash
npm run delegate
```
"Instead of running this locally, I'll delegate it to the cloud using `/delegate`..."

Watch as:
- The agent analyzes dependencies
- Identifies breaking changes
- Modifies code automatically
- Runs tests with Playwright
- Creates a pull request

### Scene 4: Continue Working (30 seconds)
"Notice I can continue working locally while the agent works remotely..."

### Scene 5: View Results (1 minute)
"The agent has completed the upgrade and created a PR. Let's see what changed..."

## 🔧 How It Works

### Simulated Components

1. **CLI Interface**: Uses Commander.js, Chalk, and Ora for rich terminal UI
2. **Streaming Logs**: Pre-scripted messages with realistic timing
3. **Agent Executor**: Simulates remote execution with progress updates
4. **Code Analysis**: Detects Next.js 15 patterns that need updating
5. **PR Creation**: Mocks GitHub PR creation process

### Real Components

1. **Next.js App**: Actual Next.js 15 application with real code
2. **Code Transformations**: Uses patterns from real Next.js 15→16 migration
3. **Breaking Changes**: Based on official Next.js 16 migration guide
4. **Test Execution**: Can run real Playwright tests (optional)

## 📝 Key Breaking Changes Demonstrated

### Next.js 15 → 16 Upgrade

- **Async Request APIs**: `cookies()`, `headers()`, `params()` become async
- **Dynamic Route Parameters**: Must be awaited
- **Caching Behavior**: New default caching semantics
- **Image Component**: Updated default behavior
- **React 19.2**: Integration and new features

## 🛠️ Customization

### Modify Log Messages
Edit `cli/lib/streaming.js` to customize log output:

```javascript
const logMessages = [
  { delay: 500, message: "Your custom message", type: "info" }
];
```

### Change Migration Plan
Edit `cli/data/migration-plan.json` to add/remove steps.

### Add Real GitHub Integration
Uncomment GitHub API sections in `cli/lib/agent.js` and add your token:

```javascript
const octokit = new Octokit({ auth: process.env.GITHUB_TOKEN });
```

## 🎓 Educational Notes

This is a **demonstration** that replicates the developer experience. The real GitHub Copilot CLI:
- Runs on GitHub's cloud infrastructure
- Uses proprietary AI models
- Has direct integration with GitHub repositories
- Provides actual remote code execution

To use the real GitHub Copilot CLI:
```bash
gh extension install github/copilot-cli
gh copilot suggest "Create Next.js migration plan"
```

## 📚 Learn More

- [GitHub Copilot CLI](https://copilot.github.com)
- [Next.js 16 Migration Guide](https://nextjs.org/docs/upgrading)
- [GitHub Copilot Coding Agent](https://github.blog/changelog/2026-01-26-agents-tab)

## 🤝 Contributing

This demo is for educational purposes. Feel free to customize and extend it!

## 📄 License

MIT
