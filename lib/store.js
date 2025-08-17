/**
 * File: lib/store.js
 * Author: Rajat Sharma
 * Email: rajatxt@proton.me
 * Date: 2025-07-30
 * License: ISC
 * Description: Store file
 */

import { existsSync } from 'fs';
import { join } from 'path';
import { readFile, writeFile } from 'fs/promises';
import config from '../config.js';
import { Key } from '../models/Key.js';

/**
 * @typedef StoreDefaultData
 * @property {string} name
 * @property {string} schemaVersion
 * @property {Array<Key>} keys
 */

/** @type {StoreDefaultData} */
const defaultData = {
    name: 'KeymanStore',
    schemaVersion: 1.0,
    keys: [],
};

/** @type {StoreDefaultData} */
var _data = defaultData;

/** @type {string} */
var _filepath = '';

/**
 * Encode data to JSON string
 * @param {StoreDefaultData} data
 * @returns {string}
 */
function encode(data = {}) {
    return JSON.stringify(data, null, 4);
}

/**
 * Decode JSON string to data
 * @param {string} raw
 * @returns {StoreDefaultData}
 */
function decode(raw) {
    try {
        /** @type {StoreDefaultData} */
        let json = JSON.parse(raw);

        // Parse `keys` object array
        if (Array.isArray(json.keys)) {
            json.keys = json.keys.map(Key.parse);
        }

        return json;
    } catch (error) {
        return defaultData;
    }
}

export default {
    /**
     * Get store data
     * @returns {StoreDefaultData}
     */
    get data() {
        return _data;
    },

    /**
     * Setup store
     * @param {string} filename
     * @returns {Promise<void>}
     */
    async setup(filename = config.defaultStoreFile) {
        if (!filename.endsWith('.json')) {
            filename += '.json';
        }
        _filepath = join(process.cwd(), filename);

        if (existsSync(_filepath)) {
            const content = await readFile(_filepath, 'utf8');
            _data = decode(content);
        } else {
            await writeFile(_filepath, encode(defaultData));
        }
    },

    /**
     * Commit data to store
     * @returns {Promise<void>}
     */
    async commit() {
        await writeFile(_filepath, encode(_data));
    },
};
