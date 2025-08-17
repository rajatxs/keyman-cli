/**
 * File: cmd/add.js
 * Author: Rajat Sharma
 * Email: rajatxt@proton.me
 * Date: 2025-07-30
 * License: ISC
 * Description: Command to add a new key
 */

import { Command } from 'commander';
import chalk from 'chalk';
import inquirer from 'inquirer';
import { encryptText } from '../lib/crypto.js';
import store from '../lib/store.js';
import keydb from '../db/key.js';
import config from '../config.js';

export const addCommand = new Command('add');

addCommand.description('add a new key');
addCommand.option('-f, --filename <filename>', 'store filename', config.defaultStoreFile);
addCommand.argument('<name>', 'Key name');
addCommand.action(async function (name, options) {
    try {
        await store.setup(options.filename);

        if (keydb.exists(name)) {
            console.error(chalk.red('ERROR'), 'Key already exists');
        } else {
            const answers = await inquirer.prompt([
                {
                    type: 'password',
                    name: 'secret',
                    message: 'Type your password',
                },
                {
                    type: 'editor',
                    name: 'value',
                    message: 'Type your key value',
                },
            ]);

            await keydb.insert(name, encryptText(answers.value, answers.secret));
            console.info(chalk.green('DONE'), 'Key added successfully');
        }
    } catch (error) {
        console.error(chalk.red('ERROR'), error);
        return;
    }
});
