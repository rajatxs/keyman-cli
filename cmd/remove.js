/**
 * File: cmd/remove.js
 * Author: Rajat Sharma
 * Email: rajatxt@proton.me
 * Date: 2025-07-30
 * License: ISC
 * Description: Command to remove a key
 */

import { Command } from 'commander';
import chalk from 'chalk';
import store from '../lib/store.js';
import keydb from '../db/key.js';
import config from '../config.js';

export const removeCommand = new Command('remove');
removeCommand.description('remove a key');
removeCommand.option('-f, --filename <filename>', 'store filename', config.defaultStoreFile);
removeCommand.argument('<name>', 'Key name');
removeCommand.action(async function (name, options) {
    let key = null;

    try {
        await store.setup(options.filename);
        key = keydb.get(name);
    } catch (error) {
        console.error(chalk.red('ERROR'), error);
        return;
    }

    if (!key) {
        console.error(chalk.red('ERROR'), 'Key not found');
        return;
    }

    try {
        await keydb.remove(name);
        console.info(chalk.green('DONE'), 'Key removed successfully');
    } catch (error) {
        console.error(chalk.red('ERROR'), error);
    }
});
