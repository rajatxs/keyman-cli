/**
 * File: cmd/list.js
 * Author: Rajat Sharma
 * Email: rajatxt@proton.me
 * Date: 2025-07-30
 * License: ISC
 * Description: Command to list all keys
 */

import { Command } from 'commander';
import Table from 'cli-table3';
import chalk from 'chalk';
import store from '../lib/store.js';
import keydb from '../db/key.js';
import config from '../config.js';

export const listCommand = new Command('list');

listCommand.description('show list of all keys');
listCommand.option('-f, --filename <filename>', 'store filename', config.defaultStoreFile);
listCommand.action(async function (options) {
    let keys = [];
    const table = new Table({
        head: ['Name', 'Created At'],
    });

    try {
        await store.setup(options.filename);
        keys = keydb.findAll();
    } catch (error) {
        console.error(chalk.red('ERROR'), error);
        return;
    }

    if (keys.length > 0) {
        for (const key of keys) {
            table.push([key.name, key.createdAt.toLocaleString()]);
        }

        console.info(table.toString());
    } else {
        console.info(chalk.yellow('INFO'), 'No keys found');
    }
});
