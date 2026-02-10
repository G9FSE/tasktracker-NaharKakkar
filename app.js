const fs = require('fs');
const path = require('path');

const TASKS_FILE = path.join(__dirname, 'tasks.json');

// Task statuses
const STATUSES = {
  TODO: 'todo',
  IN_PROGRESS: 'inprogress',
  DONE: 'done'
};

// Initialize or load tasks from JSON file
function loadTasks() {
  try {
    if (fs.existsSync(TASKS_FILE)) {
      const data = fs.readFileSync(TASKS_FILE, 'utf-8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error loading tasks:', error.message);
  }
  return [];
}

// Save tasks to JSON file
function saveTasks(tasks) {
  try {
    fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error saving tasks:', error.message);
    process.exit(1);
  }
}

// Generate unique task ID
function generateId() {
  return Date.now().toString();
}

// Add a new task
function addTask(title) {
  if (!title) {
    console.error('Error: Task title is required');
    process.exit(1);
  }

  const tasks = loadTasks();
  const newTask = {
    id: generateId(),
    title,
    status: STATUSES.TODO,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  tasks.push(newTask);
  saveTasks(tasks);
  console.log(`✓ Task added successfully (ID: ${newTask.id})`);
  displayTask(newTask);
}

// Update a task
function updateTask(id, newTitle) {
  if (!id || !newTitle) {
    console.error('Error: Task ID and new title are required');
    process.exit(1);
  }

  const tasks = loadTasks();
  const task = tasks.find(t => t.id === id);

  if (!task) {
    console.error(`Error: Task with ID ${id} not found`);
    process.exit(1);
  }

  task.title = newTitle;
  task.updatedAt = new Date().toISOString();
  saveTasks(tasks);
  console.log('✓ Task updated successfully');
  displayTask(task);
}

// Delete a task
function deleteTask(id) {
  if (!id) {
    console.error('Error: Task ID is required');
    process.exit(1);
  }

  const tasks = loadTasks();
  const taskIndex = tasks.findIndex(t => t.id === id);

  if (taskIndex === -1) {
    console.error(`Error: Task with ID ${id} not found`);
    process.exit(1);
  }

  const deletedTask = tasks[taskIndex];
  tasks.splice(taskIndex, 1);
  saveTasks(tasks);
  console.log('✓ Task deleted successfully');
  displayTask(deletedTask);
}

// Mark task as in progress
function markInProgress(id) {
  if (!id) {
    console.error('Error: Task ID is required');
    process.exit(1);
  }

  const tasks = loadTasks();
  const task = tasks.find(t => t.id === id);

  if (!task) {
    console.error(`Error: Task with ID ${id} not found`);
    process.exit(1);
  }

  task.status = STATUSES.IN_PROGRESS;
  task.updatedAt = new Date().toISOString();
  saveTasks(tasks);
  console.log('✓ Task marked as in progress');
  displayTask(task);
}

// Mark task as done
function markDone(id) {
  if (!id) {
    console.error('Error: Task ID is required');
    process.exit(1);
  }

  const tasks = loadTasks();
  const task = tasks.find(t => t.id === id);

  if (!task) {
    console.error(`Error: Task with ID ${id} not found`);
    process.exit(1);
  }

  task.status = STATUSES.DONE;
  task.updatedAt = new Date().toISOString();
  saveTasks(tasks);
  console.log('✓ Task marked as done');
  displayTask(task);
}

// Display a single task
function displayTask(task) {
  console.log(`  [${task.id}] "${task.title}" - Status: ${task.status}`);
}

// Display tasks with formatting
function displayTasks(tasks) {
  if (tasks.length === 0) {
    console.log('No tasks found');
    return;
  }

  console.log('\n--- Tasks ---');
  tasks.forEach((task, index) => {
    const statusIcon = getStatusIcon(task.status);
    console.log(`${index + 1}. [${task.id}] ${statusIcon} "${task.title}" (${task.status})`);
  });
  console.log(`\nTotal: ${tasks.length} task(s)\n`);
}

// Get status icon
function getStatusIcon(status) {
  switch (status) {
    case STATUSES.TODO:
      return '○';
    case STATUSES.IN_PROGRESS:
      return '◐';
    case STATUSES.DONE:
      return '●';
    default:
      return '?';
  }
}

// List all tasks
function listAll() {
  const tasks = loadTasks();
  displayTasks(tasks);
}

// List done tasks
function listDone() {
  const tasks = loadTasks();
  const doneTasks = tasks.filter(t => t.status === STATUSES.DONE);
  console.log('\n--- Done Tasks ---');
  displayTasks(doneTasks);
}

// List not done tasks
function listNotDone() {
  const tasks = loadTasks();
  const notDoneTasks = tasks.filter(t => t.status !== STATUSES.DONE);
  console.log('\n--- Not Done Tasks ---');
  displayTasks(notDoneTasks);
}

// List in progress tasks
function listInProgress() {
  const tasks = loadTasks();
  const inProgressTasks = tasks.filter(t => t.status === STATUSES.IN_PROGRESS);
  console.log('\n--- In Progress Tasks ---');
  displayTasks(inProgressTasks);
}

// Show help
function showHelp() {
  console.log(`
Task Manager - Command Line Application

Usage: node app.js <command> [options]

Commands:
  add <title>              - Add a new task
                           Example: node app.js add "Buy groceries"

  update <id> <title>      - Update a task title
                           Example: node app.js update 1234567890 "Buy milk"

  delete <id>              - Delete a task
                           Example: node app.js delete 1234567890

  start <id>               - Mark a task as in progress
                           Example: node app.js start 1234567890

  done <id>                - Mark a task as done
                           Example: node app.js done 1234567890

  list                     - List all tasks
                           Example: node app.js list

  list done                - List all done tasks
                           Example: node app.js list done

  list notdone             - List all not done tasks
                           Example: node app.js list notdone

  list inprogress          - List all in progress tasks
                           Example: node app.js list inprogress

  help                     - Show this help message
                           Example: node app.js help
  `);
}

// Parse and execute commands
function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    showHelp();
    return;
  }

  const command = args[0].toLowerCase();

  switch (command) {
    case 'add':
      addTask(args.slice(1).join(' '));
      break;

    case 'update':
      updateTask(args[1], args.slice(2).join(' '));
      break;

    case 'delete':
      deleteTask(args[1]);
      break;

    case 'start':
      markInProgress(args[1]);
      break;

    case 'done':
      markDone(args[1]);
      break;

    case 'list':
      if (args[1]) {
        const listType = args[1].toLowerCase();
        if (listType === 'done') {
          listDone();
        } else if (listType === 'notdone') {
          listNotDone();
        } else if (listType === 'inprogress') {
          listInProgress();
        } else {
          console.error(`Error: Unknown list type "${listType}"`);
          console.log('Available options: done, notdone, inprogress');
          process.exit(1);
        }
      } else {
        listAll();
      }
      break;

    case 'help':
      showHelp();
      break;

    default:
      console.error(`Error: Unknown command "${command}"`);
      console.log('Use "node app.js help" to see available commands');
      process.exit(1);
  }
}

main();
