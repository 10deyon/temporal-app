# Temporal TypeScript Hello World + IP Workflow
This project is a simple starter for learning Temporal with TypeScript.
It includes:

1. A classic Hello World workflow 👋
2. A workflow that fetches IP location info 🌍

## Prerequisites
1. Node.js v16+
2. npm or yarn
3. Temporal CLI (temporal)

You can install Temporal CLI from Temporal docs.

## App Installation/Run Instruction
1. Clone the repo and install dependencies:

```
git clone https://github.com/10deyon/temporal-starter-app.git
cd temporal-starter-app
npm install
```
## How to Run
Start Temporal server (dev mode):
```temporal server start-dev```

Start the worker:
```npm run start:worker```

Start the client:
```npm run start:client```

You should see logs for workflows being started and workers processing activities.

## Workflows in this Project
Hello World Workflow
A simple workflow that greets you by name.
Get IP Workflow

Takes an IP address, fetches its location info (city, region, country), and returns it.

### Project Structure
├── common/                 # Shared utilities
├── lib/                    # Config files (env, db, etc.)
├── modules/                # Core Temporal logic
│   ├── hello-world/        # Activity implementations
    │   ├── activities/     # Activity implementations
    │   ├── workflows/      # Workflow definitions
    │   └── __test__/       # Tests
├── client.ts               # Client bootstrap (starts workflows)
├── worker.ts               # Worker bootstrap (runs activities + workflows)
├── package.json
└── README.md

### Scripts
In package.json, you can add scripts like:
{
  "scripts": {
    "start:worker": "ts-node src/worker.ts",
    "start:client": "ts-node src/client.ts",
    "start:server": "temporal server start-dev",
  }
}

## Contribute & Support
If you liked this starter, don’t forget to star ⭐ the repo and clap 👏 on Medium where I explained the concepts.
Pull requests and improvements are always welcome!