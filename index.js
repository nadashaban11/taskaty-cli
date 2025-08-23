

import {Command} from 'commander';
import inquirer from 'inquirer';

import fs from 'fs/promises';
import { type } from 'os';
const filePath = './tasks.json';

const program = new Command();

const questions = [
    {
        type: 'input',
        name: 'taskName',
        message: 'please, enter the name of the task:',
    }
];

program
    .name('tasks-management')
    .description('A CLI tool for managing tasks')
    .version('1.0.0');

program
    .command('add')
    .alias('a')
    .description('Add a new task')
    .action(async()=>
        {
            inquirer
                .prompt(questions)
                .then(async (answers) => {
                    const task = {
                        id: Date.now(),
                        name: answers.taskName,
                        completed: false
                    };
                    try {
                        const data = await fs.readFile(filePath, 'utf8');
                        const tasks = JSON.parse(data || '[]');
                        tasks.push(task);
                        await fs.writeFile(filePath, JSON.stringify(tasks, null, 2));
                        console.log('Task added successfully!');
                    } catch (error) {
                        console.error('Error adding task:', error);
                    }
                })
        });


program
    .command('list')
    .alias('l')
    .description('List all tasks')
    .option('--completed', 'Show completed tasks only')
    .option('--pending' , 'show pending tasks only')
    .action(async (options) => {
            try{
                const data = await fs.readFile(filePath, 'utf8');
                let tasks = JSON.parse(data || '[]');

                if(options.completed) {
                    tasks = tasks.filter(task => task.completed);
                }

                if(options.pending) {
                    tasks = tasks.filter(task => !task.completed);
                }

                if (tasks.length === 0) {
                    console.log('No tasks found');
                    return;
                }

                console.table(tasks);

            } catch (error) {
                console.error('Error listing tasks:', error);
                process.exit();
            }
        }

    );

program
.command('remove')
    .description('Remove a task')
    .arguments('<taskId>')
    .action(async(taskId) => {
         try{
                const data = await fs.readFile(filePath, 'utf8');
                const tasks = JSON.parse(data || '[]');
                const idxToBeRemoved = tasks.findIndex(task => task.id == taskId);
                
                if (idxToBeRemoved === -1) {
                    console.log(`Task with ID ${taskId} not found!`);
                    return;
                }

                tasks.splice(idxToBeRemoved, 1);
                await fs.writeFile(filePath, JSON.stringify(tasks, null, 2));

                console.log(`Task with ID ${taskId} removed successfully.`);

            } catch (error) {
                console.error('Error removing tasks:', error);
                process.exit();
            }
        });


    program
        .command('complete')
        .description('Mark a task as complete')
        .arguments('<taskId>')
        .action(async(taskId) => {
             try{
                const data = await fs.readFile(filePath, 'utf8');
                const tasks = JSON.parse(data || '[]');
                const idxToBeCompleted = tasks.findIndex(task => task.id == taskId);

                
                if (idxToBeCompleted === -1) {
                    console.log(`Task with ID ${taskId} not found!`);
                    return;
                }

                tasks[idxToBeCompleted].completed = true;
                await fs.writeFile(filePath, JSON.stringify(tasks, null, 2));
                console.log(`Task with ID ${taskId} marked as complete.`);
            } catch (error) {
                console.error('Error completing tasks:', error);
                process.exit();
            }
        });

        program
            .command('clear')
            .description('Clear all tasks')
            .action(async () => {
                
                const {confirm} = await inquirer.prompt({
                    type: 'confirm',
                    name: 'confirm',
                    message: 'Are you sure to clear all tasks?!',
                    default: false
                })

                if (!confirm) {
                    console.log('Clear tasks cancelled');
                    return;
                }

                try {
                    await fs.writeFile(filePath, JSON.stringify([], null, 2));
                    console.log('All tasks cleared successfully.');
                } catch (error) {
                    console.error('Error clearing tasks:', error);
                    process.exit();
                }
            });

program.parse(process.argv);