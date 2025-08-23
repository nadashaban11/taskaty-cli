# taskaty-cli

A simple CLI tool for managing tasks using Node.js.

## Installation

```bash
npm install
```

## Usage

### Add a new task
```bash
node index.js add
```

### List all tasks
```bash
node index.js list
```

#### List only completed tasks
```bash
node index.js list --completed
```

#### List only pending tasks
```bash
node index.js list --pending
```

### Remove a task
```bash
node index.js remove <taskId>
```

### Mark a task as complete
```bash
node index.js complete <taskId>
```

### Clear all tasks
```bash
node index.js clear
```


## Notes
- Tasks are saved in the `tasks.json` file.
- Make sure you have Node.js installed.