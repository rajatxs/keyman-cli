/**
 * File: cmd/show.js
 * Author: Rajat Sharma
 * Email: rajatxt@proton.me
 * Date: 2025-07-30
 * License: ISC
 * Description: Command to show a key
 */

import { Command } from 'commander';
import chalk from 'chalk';
import inquirer from 'inquirer';
import { decryptText } from '../lib/crypto.js';
import store from '../lib/store.js';
import keydb from '../db/key.js';
import config from '../config.js';

export const showCommand = new Command('show');

showCommand.description('show original key value');
showCommand.option('-f, --filename <filename>', 'store filename', config.defaultStoreFile);
showCommand.argument('<name>', 'Key name');
showCommand.action(async function (name, options) {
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
        const answers = await inquirer.prompt([
            {
                type: 'password',
                name: 'secret',
                message: 'Type your password',
            },
        ]);

        console.info(decryptText(key.value, answers.secret));
    } catch (error) {
        if (error.code === 'ERR_OSSL_BAD_DECRYPT') {
            console.error(chalk.red('ERROR'), 'Invalid password');
        } else {
            console.error(chalk.red('ERROR'), 'Unable to decrypt key');
        }
    }
});
