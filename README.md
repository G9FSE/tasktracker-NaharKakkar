# Task Manager CLI

A simple command-line task manager application built with Node.js. Tasks are stored in a JSON file for persistence.

## Features

- ✓ Add new tasks
- ✓ Update existing tasks
- ✓ Delete tasks
- ✓ Mark tasks as in progress
- ✓ Mark tasks as done
- ✓ List all tasks
- ✓ Filter tasks by status (done, not done, in progress)

## Installation

```bash
# No external dependencies required - just Node.js
npm install
```

## Usage

### Add a Task
```bash
node app.js add "Your task title"
```
Example:
```bash
node app.js add "Buy groceries"
```

### Update a Task
```bash
node app.js update <task-id> "New task title"
```
Example:
```bash
node app.js update 1234567890 "Buy milk and bread"
```

### Delete a Task
```bash
node app.js delete <task-id>
```
Example:
```bash
node app.js delete 1234567890
```

### Mark Task as In Progress
```bash
node app.js start <task-id>
```
Example:
```bash
node app.js start 1234567890
```

### Mark Task as Done
```bash
node app.js done <task-id>
```
Example:
```bash
node app.js done 1234567890
```

### List All Tasks
```bash
node app.js list
```

### List Done Tasks
```bash
node app.js list done
```

### List Not Done Tasks
```bash
node app.js list notdone
```

### List In Progress Tasks
```bash
node app.js list inprogress
```

### View Help
```bash
node app.js help
```

## Task Statuses

- **todo** (○) - Task not started
- **inprogress** (◐) - Task currently in progress
- **done** (●) - Task completed

## Data Storage

Tasks are stored in `tasks.json` file in the same directory as `app.js`. The file is automatically created when you add your first task.

## Example Workflow

```bash
# Add a task
node app.js add "Complete project report"

# Mark it as in progress
node app.js start <id-from-previous-output>

# View all tasks
node app.js list

# Mark it as done
node app.js done <id-from-previous-output>

# View only done tasks
node app.js list done
```

## JSON File Format

Example `tasks.json`:
```json
[
  {
    "id": "1707574800000",
    "title": "Buy groceries",
    "status": "done",
    "createdAt": "2026-02-10T12:00:00.000Z",
    "updatedAt": "2026-02-10T12:15:00.000Z"
  },
  {
    "id": "1707574801000",
    "title": "Complete project report",
    "status": "inprogress",
    "createdAt": "2026-02-10T12:05:00.000Z",
    "updatedAt": "2026-02-10T12:10:00.000Z"
  }
]
```

## Requirements

- Node.js (v12 or higher)
- No external dependencies

## License

ISC
