#!/usr/bin/env node

/**
 * Keyman CLI
 * Simple key management utility
 * File: cmd/keyman.js
 * Author: Rajat Sharma
 * Email: rajatxt@proton.me
 * Date: 2025-07-30 12:06 AM
 * License: ISC
 * Description: Keyman CLI
 */

import { Command } from 'commander';
import { listCommand } from './list.js';
import { addCommand } from './add.js';
import { showCommand } from './show.js';
import { removeCommand } from './remove.js';

const cmd = new Command('keyman');

cmd.name('keyman');
cmd.description('Simple key management utility');
cmd.version('0.0.1', '-v', '--version');
cmd.addCommand(listCommand);
cmd.addCommand(addCommand);
cmd.addCommand(showCommand);
cmd.addCommand(removeCommand);

cmd.parse(process.argv);
